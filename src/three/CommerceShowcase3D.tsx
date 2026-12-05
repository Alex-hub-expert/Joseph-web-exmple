import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Layers, RotateCw } from "lucide-react";
import { computeDampFactor } from "../lib/universe";
import {
  createBrushedMetalTexture,
  createContactShadowTexture,
  createStorefrontLabelTexture,
  detectSoftwareGl,
  isWebGLAvailable,
  prefersReducedMotion,
} from "./webglUtils";

type BottleFinish = "obsidian" | "amber" | "titanium";

const FINISH_SPECS: Record<
  BottleFinish,
  {
    label: string;
    color: number;
    roughness: number;
    metalness: number;
    opacity: number;
    swatch: string;
  }
> = {
  obsidian: {
    label: "Obsidian Matte",
    color: 0x161c26,
    roughness: 0.62,
    metalness: 0.15,
    opacity: 1,
    swatch: "#1e293b",
  },
  amber: {
    label: "Amber Crystal",
    color: 0xd97706,
    roughness: 0.14,
    metalness: 0.05,
    opacity: 0.72,
    swatch: "#d97706",
  },
  titanium: {
    label: "Brushed Titanium",
    color: 0x94a3b8,
    roughness: 0.24,
    metalness: 0.92,
    opacity: 1,
    swatch: "#94a3b8",
  },
};

export default function CommerceShowcase3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [finish, setFinish] = useState<BottleFinish>("obsidian");
  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [webglOk, setWebglOk] = useState(true);

  const finishRef = useRef<BottleFinish>(finish);
  const explodedRef = useRef<boolean>(exploded);
  const autoSpinRef = useRef<boolean>(autoSpin);
  const requestRenderFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    finishRef.current = finish;
    requestRenderFnRef.current?.();
  }, [finish]);

  useEffect(() => {
    explodedRef.current = exploded;
    requestRenderFnRef.current?.();
  }, [exploded]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    requestRenderFnRef.current?.();
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d15);
    scene.fog = new THREE.FogExp2(0x090d15, 0.055);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(3.8, 1.95, 6.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.setAttribute("aria-label", "Interactive 3D e-commerce product stage");
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0b1120, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e2, 2.2);
    keyLight.position.set(4.5, 6.5, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00d8ff, 1.15);
    rimLight.position.set(-4, 3, -5);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 9.0;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.target.set(0, -0.05, 0);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const brushedTex = createBrushedMetalTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    const labelTextures: Record<BottleFinish, THREE.CanvasTexture> = {
      obsidian: createStorefrontLabelTexture("Obsidian", maxAniso),
      amber: createStorefrontLabelTexture("Amber", maxAniso),
      titanium: createStorefrontLabelTexture("Titanium", maxAniso),
    };

    const disposables: { dispose: () => void }[] = [
      envTex,
      brushedTex,
      shadowTex,
      labelTextures.obsidian,
      labelTextures.amber,
      labelTextures.titanium,
    ];

    // === 1. ARCHITECTURAL PLINTH & CONTACT SHADOW ===
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x131924,
      roughness: 0.78,
      metalness: 0.12,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.25,
      metalness: 0.9,
      bumpMap: brushedTex,
      bumpScale: 0.01,
    });
    const plinthGeo = new THREE.CylinderGeometry(1.55, 1.72, 0.36, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -1.24;
    plinthMesh.receiveShadow = !isSoftwareGl;
    scene.add(plinthMesh);

    const trimRingGeo = new THREE.TorusGeometry(1.56, 0.025, 14, 64);
    const trimRing = new THREE.Mesh(trimRingGeo, trimMat);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = -1.06;
    scene.add(trimRing);

    const contactGeo = new THREE.CircleGeometry(1.15, 32);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    const contactDisc = new THREE.Mesh(contactGeo, contactMat);
    contactDisc.rotation.x = -Math.PI / 2;
    contactDisc.position.y = -1.045;
    scene.add(contactDisc);
    disposables.push(plinthMat, trimMat, plinthGeo, trimRingGeo, contactGeo, contactMat);

    // === 2. COMPOSITE LUXURY PRODUCT VESSEL (6 distinct procedural parts) ===
    const productGroup = new THREE.Group();
    scene.add(productGroup);

    // LatheGeometry sculpted serum bottle silhouette
    const bottleProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.64, 0.0),
      new THREE.Vector2(0.68, 0.08),
      new THREE.Vector2(0.68, 1.28),
      new THREE.Vector2(0.58, 1.54),
      new THREE.Vector2(0.28, 1.68),
      new THREE.Vector2(0.28, 1.88),
    ];
    const bottleGeo = new THREE.LatheGeometry(bottleProfile, 40);
    bottleGeo.translate(0, -1.04, 0);
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: FINISH_SPECS.obsidian.color,
      roughness: FINISH_SPECS.obsidian.roughness,
      metalness: FINISH_SPECS.obsidian.metalness,
      clearcoat: 0.75,
      clearcoatRoughness: 0.16,
      transparent: true,
      opacity: 1,
    });
    const bottleMesh = new THREE.Mesh(bottleGeo, bottleMat);
    bottleMesh.castShadow = !isSoftwareGl;
    bottleMesh.receiveShadow = !isSoftwareGl;
    productGroup.add(bottleMesh);

    // Inner luminous reservoir core (revealed during Exploded View or Amber Crystal)
    const innerCoreGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.12, 28);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0x00d8ff,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.1,
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    innerCoreMesh.position.y = -0.32;
    productGroup.add(innerCoreMesh);

    // Label wrap on bottle front
    const labelGeo = new THREE.CylinderGeometry(0.692, 0.692, 0.84, 32, 1, true, -0.85, 1.7);
    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTextures.obsidian,
      roughness: 0.42,
      metalness: 0.15,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.36;
    productGroup.add(labelMesh);

    // Fluted collar
    const collarGroup = new THREE.Group();
    collarGroup.position.y = 0.88;
    const collarGeo = new THREE.CylinderGeometry(0.32, 0.34, 0.24, 32);
    const collarMesh = new THREE.Mesh(collarGeo, trimMat);
    collarGroup.add(collarMesh);
    productGroup.add(collarGroup);

    // Dropper cap (LatheGeometry)
    const capProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.26, 0.0),
      new THREE.Vector2(0.24, 0.26),
      new THREE.Vector2(0.16, 0.48),
      new THREE.Vector2(0.0, 0.52),
    ];
    const capGeo = new THREE.LatheGeometry(capProfile, 32);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.48,
      metalness: 0.25,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 1.0;
    capMesh.castShadow = !isSoftwareGl;
    productGroup.add(capMesh);

    // Floating modular storefront architectural glass frame behind product
    const slabGeo = new THREE.BoxGeometry(1.75, 2.2, 0.04);
    const slabMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      roughness: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.42,
    });
    const slabLeft = new THREE.Mesh(slabGeo, slabMat);
    slabLeft.position.set(-1.35, 0.25, -1.25);
    slabLeft.rotation.y = 0.24;
    scene.add(slabLeft);

    const slabRight = new THREE.Mesh(slabGeo, slabMat);
    slabRight.position.set(1.42, 0.05, -1.45);
    slabRight.rotation.y = -0.22;
    scene.add(slabRight);

    disposables.push(
      bottleGeo,
      bottleMat,
      innerCoreGeo,
      innerCoreMat,
      labelGeo,
      labelMat,
      collarGeo,
      capGeo,
      capMat,
      slabGeo,
      slabMat
    );

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let renderBusy = false;
    let renderDirty = false;
    let activeFinish: BottleFinish = "obsidian";

    function applyFinishMaterial(next: BottleFinish) {
      const spec = FINISH_SPECS[next];
      bottleMat.color.setHex(spec.color);
      bottleMat.roughness = spec.roughness;
      bottleMat.metalness = spec.metalness;
      bottleMat.opacity = spec.opacity;
      labelMat.map = labelTextures[next];
      labelMat.needsUpdate = true;
    }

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

    function stepAndCheckSettled(dt: number): boolean {
      const damp = computeDampFactor(7, dt);

      if (activeFinish !== finishRef.current) {
        activeFinish = finishRef.current;
        applyFinishMaterial(activeFinish);
      }

      const targetCapY = explodedRef.current ? 1.58 : 1.0;
      const targetCollarY = explodedRef.current ? 1.18 : 0.88;
      const targetCoreY = explodedRef.current ? 0.28 : -0.32;

      capMesh.position.y = THREE.MathUtils.lerp(capMesh.position.y, targetCapY, damp);
      collarGroup.position.y = THREE.MathUtils.lerp(collarGroup.position.y, targetCollarY, damp);
      innerCoreMesh.position.y = THREE.MathUtils.lerp(innerCoreMesh.position.y, targetCoreY, damp);

      if (autoSpinRef.current && !reducedMotion) {
        productGroup.rotation.y += dt * 0.45;
      }

      controls.update();

      const explodedDelta =
        Math.abs(capMesh.position.y - targetCapY) +
        Math.abs(collarGroup.position.y - targetCollarY) +
        Math.abs(innerCoreMesh.position.y - targetCoreY);

      return (autoSpinRef.current && !reducedMotion) || explodedDelta > 0.002;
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
        const needsMoreFrames = stepAndCheckSettled(dt);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if ((renderDirty || needsMoreFrames) && !disposed) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderFnRef.current = requestRender;

    const handleControlChange = () => requestRender();
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    controls.addEventListener("change", handleControlChange);
    window.addEventListener("resize", handleResize);
    requestRender();

    return () => {
      disposed = true;
      requestRenderFnRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.removeEventListener("change", handleControlChange);
      controls.dispose();
      window.removeEventListener("resize", handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglOk) {
    return (
      <div className="w-full h-[460px] rounded-2xl border border-white/10 bg-[#0C1018] flex items-center justify-center p-8 text-center">
        <div>
          <p className="font-mono text-xs text-[#00D8FF] mb-2">STOREFRONT PREVIEW</p>
          <p className="text-lg font-medium text-[#EEF2F8]">
            Interactive 3D Product Stage — CSH Atelier
          </p>
          <p className="text-sm text-[#94A3B8] mt-2 max-w-sm">
            Drag-orbit 3D inspection, material finish switching, and exploded packaging anatomy.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[480px] md:h-[540px] rounded-2xl border border-white/12 bg-[#090D15] overflow-hidden">
      <div
        ref={mountRef}
        data-testid="commerce-canvas-mount"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Top-left subtle caption */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-[#94A3B8]">
        <span className="font-mono">3D Storefront Demonstration · Drag to inspect</span>
        <span className="font-mono text-[#CBD5E1]">{FINISH_SPECS[finish].label}</span>
      </div>

      {/* Compact bottom dock (no backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-xl rounded-xl border border-white/15 bg-[#0C1018]/92 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5" role="group" aria-label="Product material finishes">
          {(Object.keys(FINISH_SPECS) as BottleFinish[]).map((key) => {
            const spec = FINISH_SPECS[key];
            const active = finish === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFinish(key)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#EEF2F8] text-[#06080D]"
                    : "text-[#CBD5E1] hover:text-[#EEF2F8] hover:bg-white/5"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/30"
                  style={{ backgroundColor: spec.swatch }}
                  aria-hidden="true"
                />
                {spec.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            aria-pressed={exploded}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              exploded
                ? "bg-[#00D8FF] text-[#06080D]"
                : "text-[#CBD5E1] border border-white/10 hover:border-white/25"
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            {exploded ? "Assemble" : "Explode View"}
          </button>

          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            aria-pressed={autoSpin}
            aria-label={autoSpin ? "Pause rotation" : "Resume rotation"}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              autoSpin
                ? "text-[#00D8FF] border border-[#00D8FF]/40"
                : "text-[#94A3B8] border border-white/10 hover:text-[#EEF2F8]"
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            Spin
          </button>
        </div>
      </div>
    </div>
  );
}
