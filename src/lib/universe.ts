export type UniverseNodeId =
  | "commerce"
  | "web"
  | "creative"
  | "strategy"
  | "learning"
  | "innovation";

export interface SpatialNodeSpec {
  id: UniverseNodeId;
  indexLabel: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  route: string;
  sectionAnchor: string;
  accentHex: string;
  orbitRadius: number;
  orbitAngleRad: number;
  orbitElevation: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export const SPATIAL_NODES: SpatialNodeSpec[] = [
  {
    id: "commerce",
    indexLabel: "01",
    title: "Commerce",
    shortLabel: "Commerce",
    tagline: "Primary Specialization · E-commerce Architecture",
    description:
      "Shopify storefronts, high-converting product presentation, checkout clarity, and digital commerce strategy built for real business momentum.",
    route: "/work?category=E-commerce",
    sectionAnchor: "#commerce",
    accentHex: "#00D8FF",
    orbitRadius: 4.1,
    orbitAngleRad: 0.25,
    orbitElevation: 0.75,
    cameraPosition: [6.4, 2.2, 4.6],
    cameraTarget: [2.8, 0.5, 0.9],
  },
  {
    id: "web",
    indexLabel: "02",
    title: "Web Experiences",
    shortLabel: "Web",
    tagline: "Custom Architecture · Interactive Interfaces",
    description:
      "Business websites, launch narratives, and spatially choreographed web applications engineered without cookie-cutter templates.",
    route: "/work?category=Web%20Development",
    sectionAnchor: "#digital-creation",
    accentHex: "#2E6BFF",
    orbitRadius: 4.35,
    orbitAngleRad: 1.32,
    orbitElevation: -0.5,
    cameraPosition: [2.2, 1.4, 6.8],
    cameraTarget: [0.9, -0.3, 2.8],
  },
  {
    id: "creative",
    indexLabel: "03",
    title: "Creative Production",
    shortLabel: "Production",
    tagline: "Visual Storytelling · Commercial Direction",
    description:
      "Promotional films, product art direction, and cohesive visual campaigns designed to make strong ideas impossible to overlook.",
    route: "/work?category=Creative%20Production",
    sectionAnchor: "#creative-production",
    accentHex: "#7C5CFF",
    orbitRadius: 4.2,
    orbitAngleRad: 2.38,
    orbitElevation: 0.9,
    cameraPosition: [-5.1, 2.5, 5.2],
    cameraTarget: [-2.2, 0.6, 2.0],
  },
  {
    id: "strategy",
    indexLabel: "04",
    title: "Business Strategy",
    shortLabel: "Strategy",
    tagline: "Commercial Positioning · Growth Thinking",
    description:
      "Understanding the market, customer psychology, and revenue logic behind every interface before writing a single line of code.",
    route: "/work?category=Digital%20Strategy",
    sectionAnchor: "#business-strategy",
    accentHex: "#38BDF8",
    orbitRadius: 4.4,
    orbitAngleRad: 3.45,
    orbitElevation: -0.65,
    cameraPosition: [-6.6, 1.3, -3.5],
    cameraTarget: [-2.8, -0.4, -1.2],
  },
  {
    id: "learning",
    indexLabel: "05",
    title: "Learning and Teaching",
    shortLabel: "Learning",
    tagline: "Practical Education · First Principles",
    description:
      "Helping beginners understand how websites, domains, DNS, business systems, and visual tools actually work from the foundations up.",
    route: "/learning",
    sectionAnchor: "#learning",
    accentHex: "#00D8FF",
    orbitRadius: 4.15,
    orbitAngleRad: 4.5,
    orbitElevation: 0.6,
    cameraPosition: [-1.4, 2.1, -6.9],
    cameraTarget: [-0.6, 0.4, -2.8],
  },
  {
    id: "innovation",
    indexLabel: "06",
    title: "Innovation",
    shortLabel: "Innovation",
    tagline: "AI · 3D Web · Spatial Experiments",
    description:
      "Prototyping with real-time WebGL, deep-reasoning AI workflows, and tactile interfaces that turn emerging tech into practical advantage.",
    route: "/work?category=Experiments",
    sectionAnchor: "#innovation",
    accentHex: "#7C5CFF",
    orbitRadius: 4.3,
    orbitAngleRad: 5.55,
    orbitElevation: -0.35,
    cameraPosition: [5.4, 1.5, -5.0],
    cameraTarget: [2.4, -0.2, -2.1],
  },
];

export const OVERVIEW_CAMERA = {
  position: [-2.2, 1.85, 10.6] as [number, number, number],
  target: [-1.85, 0, 0] as [number, number, number],
};

export function getNodeCartesianPosition(node: SpatialNodeSpec): [number, number, number] {
  const x = Math.cos(node.orbitAngleRad) * node.orbitRadius;
  const z = Math.sin(node.orbitAngleRad) * node.orbitRadius;
  const y = node.orbitElevation;
  return [x, y, z];
}

export function getSpatialNodeById(id: UniverseNodeId | null): SpatialNodeSpec | null {
  if (!id) return null;
  return SPATIAL_NODES.find((node) => node.id === id) ?? null;
}

export function clampPointerParallax(
  normalizedX: number,
  normalizedY: number,
  maxOffset = 0.65
): { x: number; y: number } {
  const clampedX = Math.max(-1, Math.min(1, normalizedX));
  const clampedY = Math.max(-1, Math.min(1, normalizedY));
  return {
    x: clampedX * maxOffset,
    y: clampedY * maxOffset,
  };
}

export type PortfolioCategory =
  | "All"
  | "E-commerce"
  | "Web Development"
  | "Creative Production"
  | "Digital Strategy"
  | "Education"
  | "Experiments";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "E-commerce",
  "Web Development",
  "Creative Production",
  "Digital Strategy",
  "Education",
  "Experiments",
];

export interface FilterableProject {
  slug: string;
  category: Exclude<PortfolioCategory, "All">;
  tags: string[];
}

export function filterProjects<T extends FilterableProject>(
  projects: T[],
  category: PortfolioCategory
): T[] {
  if (category === "All") {
    return projects;
  }
  return projects.filter((item) => item.category === category);
}

export function getRelatedProjects<T extends FilterableProject>(
  projects: T[],
  currentSlug: string,
  limit = 2
): T[] {
  const current = projects.find((item) => item.slug === currentSlug);
  if (!current) {
    return projects.slice(0, limit);
  }
  const sameCategory = projects.filter(
    (item) => item.slug !== currentSlug && item.category === current.category
  );
  const others = projects.filter(
    (item) => item.slug !== currentSlug && item.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function computeDampFactor(lambda: number, deltaSeconds: number): number {
  const safeDelta = Math.max(0, Math.min(deltaSeconds, 0.1));
  return 1 - Math.exp(-lambda * safeDelta);
}
