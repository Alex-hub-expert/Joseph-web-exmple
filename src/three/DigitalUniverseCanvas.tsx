import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { ArrowRight, ChevronDown, ChevronUp, Compass, RotateCcw } from "lucide-react";
import {
  OVERVIEW_CAMERA,
  SPATIAL_NODES,
  type SpatialNodeSpec,
  type UniverseNodeId,
  clampPointerParallax,
  computeDampFactor,
  getNodeCartesianPosition,
  getSpatialNodeById,
} from "../lib/universe";
import {
  createArchitecturalGridTexture,
  createBeveledBracketGeometry,
  createBrushedMetalTexture,
  createContactShadowTexture,
  detectSoftwareGl,
  isWebGLAvailable,
  prefersReducedMotion,
} from "./webglUtils";

interface DigitalUniverseCanvasProps {
  selectedNodeId: UniverseNodeId | null;
  onSelectNode: (nodeId: UniverseNodeId | null) => void;
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (anchor: string) => void;
}

// Pre-allocated scratch math helpers (zero per-frame GC)
const _desiredCamPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _dummyObj = new THREE.Object3D();

export default function DigitalUniverseCanvas({
  selectedNodeId,
  onSelectNode,
  onNavigateRoute,
  onScrollToSection,
}: DigitalUniverseCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedNodeRef = useRef<UniverseNodeId | null>(selectedNodeId);
  const onSelectNodeRef = useRef(onSelectNode);
  const manualOverrideRef = useRef(false);
  const scrollRatioRef = useRef(0);

  const [hoveredNodeId, setHoveredNodeId] = useState<UniverseNodeId | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    selectedNodeRef.current = selectedNodeId;
    manualOverrideRef.current = false;
  }, [selectedNodeId]);

  useEffect(() => {
    onSelectNodeRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }
      if (e.key === "h" || e.key === "H") {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === "Escape" && selectedNodeRef.current) {
        onSelectNodeRef.current(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglReady(false);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(0x06080d);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(0x06080d, 0.036);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    camera.position.set(...OVERVIEW_CAMERA.position);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.setAttribute("aria-label", "Interactive 3D Calistus Smart Hub digital universe");
    container.appendChild(renderer.domElement);

    // Studio IBL environment (mandatory for realistic titanium & glass)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTexture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting rig: warm key + cool hemisphere fill + cyan rim
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x0b101b, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.1);
    keyLight.position.set(7, 10, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 28;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00d8ff, 1.35);
    rimLight.position.set(-7, 4, -8);
    scene.add(rimLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false; // preserve clean page scroll
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.rotateSpeed = 0.65;
    controls.target.set(...OVERVIEW_CAMERA.target);

    const handleControlStart = () => {
      manualOverrideRef.current = true;
    };
    controls.addEventListener("start", handleControlStart);

    // Procedural Textures & Shared Materials
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const brushedTex = createBrushedMetalTexture(maxAniso);
    const gridTex = createArchitecturalGridTexture(maxAniso);
    const shadowTex = createContactShadowTexture();

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x9aa5b4,
      metalness: 0.92,
      roughness: 0.24,
      bumpMap: brushedTex,
      bumpScale: 0.015,
      anisotropy: 0.75,
    });

    const graphiteMat = new THREE.MeshStandardMaterial({
      color: 0x1a2232,
      metalness: 0.65,
      roughness: 0.52,
    });

    const prismCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x00d8ff,
      emissive: 0x0a4d6e,
      emissiveIntensity: 0.95,
      metalness: 0.2,
      roughness: 0.14,
      clearcoat: 1.0,
    });

    const opticalShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.0,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.28 : 1.0,
      ior: 1.58,
      thickness: 1.2,
      clearcoat: 1.0,
      depthWrite: false,
    });

    // Disposables registry
    const disposables: { dispose: () => void }[] = [
      envTexture,
      brushedTex,
      gridTex,
      shadowTex,
      titaniumMat,
      graphiteMat,
      prismCoreMat,
      opticalShellMat,
    ];

    // === 1. CENTRAL COMPOSITE SCULPTURE (7 distinct procedural parts) ===
    const hubGroup = new THREE.Group();
    scene.add(hubGroup);

    const coreGeo = new THREE.OctahedronGeometry(0.92, 0);
    const coreMesh = new THREE.Mesh(coreGeo, prismCoreMat);
    coreMesh.castShadow = !isSoftwareGl;
    hubGroup.add(coreMesh);
    disposables.push(coreGeo);

    const shellGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const shellMesh = new THREE.Mesh(shellGeo, opticalShellMat);
    shellMesh.renderOrder = 5;
    hubGroup.add(shellMesh);
    disposables.push(shellGeo);

    const innerRingGeo = new THREE.TorusGeometry(1.78, 0.065, 20, 96);
    const innerRing = new THREE.Mesh(innerRingGeo, titaniumMat);
    innerRing.rotation.x = Math.PI * 0.36;
    innerRing.castShadow = !isSoftwareGl;
    hubGroup.add(innerRing);
    disposables.push(innerRingGeo);

    const outerRingGeo = new THREE.TorusGeometry(2.26, 0.085, 20, 110);
    const outerRing = new THREE.Mesh(outerRingGeo, graphiteMat);
    outerRing.rotation.y = Math.PI * 0.28;
    outerRing.rotation.x = -Math.PI * 0.18;
    outerRing.castShadow = !isSoftwareGl;
    hubGroup.add(outerRing);
    disposables.push(outerRingGeo);

    const bracketGeo = createBeveledBracketGeometry(2.38, 2.15, 0.42, 0.16);
    disposables.push(bracketGeo);
    for (let i = 0; i < 4; i++) {
      const bracket = new THREE.Mesh(bracketGeo, titaniumMat);
      const angle = (i * Math.PI) / 2;
      bracket.position.set(Math.cos(angle) * 2.26, 0, Math.sin(angle) * 2.26);
      bracket.rotation.y = -angle;
      outerRing.add(bracket);
    }

    const pedestalRingGeo = new THREE.CylinderGeometry(1.35, 1.6, 0.18, 48);
    const pedestalRing = new THREE.Mesh(pedestalRingGeo, graphiteMat);
    pedestalRing.position.set(0, -2.72, 0);
    pedestalRing.receiveShadow = !isSoftwareGl;
    scene.add(pedestalRing);
    disposables.push(pedestalRingGeo);

    // Architectural floor plane + contact shadow
    const floorGeo = new THREE.CircleGeometry(18, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: gridTex,
      roughness: 0.85,
      metalness: 0.1,
      transparent: true,
      opacity: 0.42,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.84;
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);
    disposables.push(floorGeo, floorMat);

    const contactGeo = new THREE.CircleGeometry(2.6, 32);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const contactMesh = new THREE.Mesh(contactGeo, contactMat);
    contactMesh.rotation.x = -Math.PI / 2;
    contactMesh.position.y = -2.81;
    scene.add(contactMesh);
    disposables.push(contactGeo, contactMat);

    // === 2. SIX ORBITAL SPATIAL CAPABILITY NODES + TUBE CONDUITS ===
    const nodeCoreGeo = new THREE.OctahedronGeometry(0.32, 0);
    const nodeCollarGeo = new THREE.TorusGeometry(0.5, 0.045, 14, 42);
    const nodeFrameGeo = createBeveledBracketGeometry(0.62, 0.54, 1.35, 0.08);
    const hitProxyGeo = new THREE.SphereGeometry(0.85, 12, 12);
    const hitProxyMat = new THREE.MeshBasicMaterial({ visible: false });
    disposables.push(nodeCoreGeo, nodeCollarGeo, nodeFrameGeo, hitProxyGeo, hitProxyMat);

    const interactiveProxies: THREE.Mesh[] = [];
    const nodeGroups = new Map<
      UniverseNodeId,
      {
        group: THREE.Group;
        basePos: THREE.Vector3;
        coreMat: THREE.MeshStandardMaterial;
        collar: THREE.Mesh;
        spec: SpatialNodeSpec;
      }
    >();

    for (const spec of SPATIAL_NODES) {
      const [nx, ny, nz] = getNodeCartesianPosition(spec);
      const group = new THREE.Group();
      group.position.set(nx, ny, nz);

      const accentColor = new THREE.Color(spec.accentHex);
      const nodeCoreMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.65,
        metalness: 0.25,
        roughness: 0.2,
      });
      disposables.push(nodeCoreMat);

      const nodeCore = new THREE.Mesh(nodeCoreGeo, nodeCoreMat);
      group.add(nodeCore);

      const collar = new THREE.Mesh(nodeCollarGeo, titaniumMat);
      collar.rotation.x = Math.PI * 0.35;
      group.add(collar);

      const frameA = new THREE.Mesh(nodeFrameGeo, graphiteMat);
      frameA.position.set(0.58, 0, 0);
      group.add(frameA);

      const frameB = new THREE.Mesh(nodeFrameGeo, graphiteMat);
      frameB.position.set(-0.58, 0, 0);
      frameB.rotation.z = Math.PI;
      group.add(frameB);

      const proxy = new THREE.Mesh(hitProxyGeo, hitProxyMat);
      proxy.layers.set(1);
      proxy.userData.nodeId = spec.id;
      group.add(proxy);
      interactiveProxies.push(proxy);

      scene.add(group);
      nodeGroups.set(spec.id, {
        group,
        basePos: new THREE.Vector3(nx, ny, nz),
        coreMat: nodeCoreMat,
        collar,
        spec,
      });

      // Curved TubeGeometry conduit linking central core to spatial node
      const midPoint = new THREE.Vector3(nx * 0.5, ny * 0.5 + 0.55, nz * 0.5);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        midPoint,
        new THREE.Vector3(nx, ny, nz),
      ]);
      const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.016, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.24,
      });
      const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
      scene.add(tubeMesh);
      disposables.push(tubeGeo, tubeMat);
    }

    // === 3. INSTANCED ARCHITECTURAL DATA FIELD ===
    const particleCount = 150;
    const starGeo = new THREE.OctahedronGeometry(0.035, 0);
    const starMat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.65,
    });
    const starInstanced = new THREE.InstancedMesh(starGeo, starMat, particleCount);
    for (let i = 0; i < particleCount; i++) {
      const radius = 5.5 + ((i * 73) % 100) * 0.09;
      const theta = i * 2.39996;
      const y = (((i * 37) % 100) / 100 - 0.5) * 6.5;
      _dummyObj.position.set(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
      const s = 0.7 + ((i * 19) % 10) * 0.07;
      _dummyObj.scale.setScalar(s);
      _dummyObj.updateMatrix();
      starInstanced.setMatrixAt(i, _dummyObj.matrix);
    }
    starInstanced.instanceMatrix.needsUpdate = true;
    starInstanced.computeBoundingSphere();
    scene.add(starInstanced);
    disposables.push(starGeo, starMat);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer Raycasting & Parallax
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let pointerParallax = { x: 0, y: 0 };
    let lastRaycastTime = 0;
    let activeHovered: UniverseNodeId | null = null;
    let pointerDownPos = { x: 0, y: 0 };

    const updateMouseNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerParallax = clampPointerParallax(_rayMouse.x, _rayMouse.y, 0.55);
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateMouseNDC(e.clientX, e.clientY);
      const now = performance.now();
      if (now - lastRaycastTime < 45) return;
      lastRaycastTime = now;

      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(interactiveProxies, false);
      const nextHovered =
        hits.length > 0 ? ((hits[0].object.userData.nodeId as UniverseNodeId) ?? null) : null;

      if (nextHovered !== activeHovered) {
        activeHovered = nextHovered;
        renderer.domElement.style.cursor = nextHovered ? "pointer" : "grab";
        setHoveredNodeId(nextHovered);
        if (reducedMotion) requestRender();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Dragging camera, not clicking a node

      updateMouseNDC(e.clientX, e.clientY);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(interactiveProxies, false);
      if (hits.length > 0) {
        const clickedId = hits[0].object.userData.nodeId as UniverseNodeId;
        manualOverrideRef.current = false;
        onSelectNodeRef.current(clickedId);
        if (reducedMotion) requestRender();
      }
    };

    const handleScroll = () => {
      const maxHeroScroll = Math.max(window.innerHeight, 600);
      scrollRatioRef.current = Math.max(0, Math.min(1, window.scrollY / maxHeroScroll));
      if (reducedMotion) requestRender();
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) requestRender();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Frame lifecycle & Software WebGL pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    let renderBusy = false;
    let renderDirty = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== "function") {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepScene(dt: number) {
      elapsed += dt;
      const damp = computeDampFactor(5.5, dt);

      // Rotate sculptural centerpiece gently
      if (!reducedMotion) {
        coreMesh.rotation.y += dt * 0.38;
        coreMesh.rotation.x = Math.sin(elapsed * 0.45) * 0.18;
        shellMesh.rotation.y -= dt * 0.16;
        innerRing.rotation.z += dt * 0.24;
        outerRing.rotation.y += dt * 0.12;
      }

      // Animate spatial nodes & emissive emphasis
      nodeGroups.forEach((entry, id) => {
        const isSelected = selectedNodeRef.current === id;
        const isHovered = activeHovered === id;
        const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.4 + entry.spec.orbitAngleRad) * 0.11;
        const targetY = entry.basePos.y + bob + (isSelected || isHovered ? 0.22 : 0);

        entry.group.position.y = THREE.MathUtils.lerp(entry.group.position.y, targetY, damp);
        if (!reducedMotion) {
          entry.collar.rotation.z += dt * (isSelected || isHovered ? 1.5 : 0.4);
        }
        const targetEmissive = isSelected ? 1.55 : isHovered ? 1.2 : 0.65;
        entry.coreMat.emissiveIntensity = THREE.MathUtils.lerp(
          entry.coreMat.emissiveIntensity,
          targetEmissive,
          damp
        );
      });

      // Smooth damped camera focus (yields immediately when user drags OrbitControls)
      if (!manualOverrideRef.current) {
        const selectedSpec = getSpatialNodeById(selectedNodeRef.current);
        if (selectedSpec) {
          _desiredCamPos.set(...selectedSpec.cameraPosition);
          _desiredTarget.set(...selectedSpec.cameraTarget);
        } else {
          const scrollShift = scrollRatioRef.current;
          _desiredCamPos.set(
            OVERVIEW_CAMERA.position[0] + pointerParallax.x,
            OVERVIEW_CAMERA.position[1] + pointerParallax.y * 0.55 + scrollShift * 1.8,
            OVERVIEW_CAMERA.position[2] - scrollShift * 2.1
          );
          _desiredTarget.set(
            OVERVIEW_CAMERA.target[0] + pointerParallax.x * 0.2,
            OVERVIEW_CAMERA.target[1] - scrollShift * 0.6,
            OVERVIEW_CAMERA.target[2]
          );
        }

        camera.position.lerp(_desiredCamPos, damp);
        controls.target.lerp(_desiredTarget, damp);
      }

      controls.update();
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.08);
        lastTime = now;
        stepScene(dt);
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      stepScene(dt);
      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    const handleControlChange = () => {
      if (reducedMotion) requestRender();
    };
    controls.addEventListener("change", handleControlChange);

    if (reducedMotion) {
      requestRender();
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("change", handleControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activeNode = getSpatialNodeById(selectedNodeId);
  const previewNode = getSpatialNodeById(hoveredNodeId);

  if (!webglReady || contextLost) {
    return (
      <div
        data-testid="universe-fallback"
        className="absolute inset-0 flex items-center justify-center bg-[#06080D] p-6"
      >
        <div className="max-w-xl border border-white/10 bg-[#0C1018] p-8 text-center rounded-2xl">
          <p className="font-mono text-xs text-[#00D8FF] tracking-wider mb-3">
            SPATIAL FALLBACK VIEW
          </p>
          <h2 className="text-2xl font-semibold text-[#EEF2F8] mb-3">
            The CSH Digital Universe
          </h2>
          <p className="text-sm text-[#94A3B8] mb-6">
            Explore the six core dimensions of Calistus Smart Hub directly below.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
            {SPATIAL_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => onNavigateRoute(node.route)}
                className="p-3 rounded-xl border border-white/10 bg-[#111827] hover:border-[#00D8FF]/50 transition-colors"
              >
                <span className="block font-mono text-xs text-[#94A3B8]">{node.indexLabel}</span>
                <span className="block text-sm font-medium text-[#EEF2F8] mt-0.5">{node.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      <div
        ref={mountRef}
        data-testid="universe-canvas-mount"
        className="w-full h-full"
      />

      {/* Hovered node pointer readout (non-occluding top-right) */}
      {previewNode && !activeNode && (
        <div className="pointer-events-none hidden md:flex items-center gap-3 absolute top-24 right-8 z-20 px-4 py-2.5 rounded-xl bg-[#0C1018]/95 border border-white/15">
          <span className="font-mono text-xs text-[#00D8FF] tabular-nums">
            {previewNode.indexLabel}
          </span>
          <span className="text-sm font-medium text-[#EEF2F8]">{previewNode.title}</span>
          <span className="text-xs text-[#94A3B8]">Click node to focus</span>
        </div>
      )}

      {/* Selected Spatial Node Detail Panel (accessible, non-occluding bottom-left above dock) */}
      {activeNode && (
        <aside
          aria-label={`${activeNode.title} spatial detail`}
          className="absolute z-20 left-4 right-4 md:left-8 md:right-auto md:w-[400px] bottom-28 md:bottom-24 rounded-2xl border border-white/15 bg-[#0C1018]/95 p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono tabular-nums">
                <span className="text-[#00D8FF]">{activeNode.indexLabel}</span>
                <span aria-hidden="true">/</span>
                <span>{activeNode.tagline}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#EEF2F8] mt-1">
                {activeNode.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectNode(null)}
              aria-label="Reset camera to full universe view"
              className="px-2.5 py-1.5 rounded-lg text-xs text-[#94A3B8] hover:text-[#EEF2F8] border border-white/10 hover:border-white/25 transition-colors whitespace-nowrap shrink-0"
            >
              Reset
            </button>
          </div>

          <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3">
            {activeNode.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => onScrollToSection(activeNode.sectionAnchor)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors whitespace-nowrap shrink-0"
            >
              Jump to Section
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute(activeNode.route)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#EEF2F8] border border-white/15 hover:border-[#00D8FF]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Open Full Page
            </button>
          </div>
        </aside>
      )}

      {/* Collapsible Bottom Spatial Navigation Dock (solid/rgba without backdrop-filter over WebGL) */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[min(920px,94vw)] w-full pointer-events-none">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          aria-expanded={!dockCollapsed}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg text-xs font-medium text-[#CBD5E1] bg-[#0C1018]/92 border border-b-0 border-white/15 hover:text-[#EEF2F8] transition-colors whitespace-nowrap shrink-0"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#00D8FF]" aria-hidden="true" />
              Show Universe Controls
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#00D8FF]" aria-hidden="true" />
              Hide Controls
            </>
          )}
        </button>

        {!dockCollapsed && (
          <nav
            aria-label="Spatial universe node selector"
            className="pointer-events-auto w-full rounded-2xl border border-white/15 bg-[#0C1018]/92 px-2.5 py-2 flex items-center gap-1.5 overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => onSelectNode(null)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedNodeId === null
                  ? "bg-[#EEF2F8] text-[#06080D]"
                  : "text-[#94A3B8] hover:text-[#EEF2F8] hover:bg-white/5"
              }`}
            >
              {selectedNodeId === null ? (
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              Overview
            </button>

            <span className="h-4 w-px bg-white/10 shrink-0 mx-0.5" aria-hidden="true" />

            {SPATIAL_NODES.map((node) => {
              const active = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectNode(active ? null : node.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#00D8FF] text-[#06080D]"
                      : "text-[#CBD5E1] hover:text-[#EEF2F8] hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? "text-[#06080D]/80" : "text-[#64748B]"
                    }`}
                  >
                    {node.indexLabel}
                  </span>
                  {node.shortLabel}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
