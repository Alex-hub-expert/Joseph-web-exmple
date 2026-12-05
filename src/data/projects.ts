import type { PortfolioCategory } from "../lib/universe";

export interface CaseStudy {
  slug: string;
  title: string;
  classification: "Concept Exploration" | "Demonstration Build";
  category: Exclude<PortfolioCategory, "All">;
  year: string;
  summary: string;
  tags: string[];
  heroImage?: string;
  heroImageAlt: string;
  visualScheme: "obsidian-amber" | "cyan-monolith" | "titanium-audio" | "glass-matrix" | "strategy-grid" | "spatial-core";
  overview: string;
  businessContext: string;
  challenge: string;
  approach: string;
  creativeDirection: string;
  implementation: string;
  deliverables: string[];
  gallery: {
    title: string;
    caption: string;
    image?: string;
    diagramType?: "wireframe" | "funnel" | "layers";
  }[];
}

export const PORTFOLIO_PROJECTS: CaseStudy[] = [
  {
    slug: "vela-botanical-commerce-atelier",
    title: "Vela Botanical Atelier",
    classification: "Demonstration Build",
    category: "E-commerce",
    year: "2027",
    summary:
      "An editorial Shopify storefront concept combining tactile 3D product inspection with friction-free bundle selection.",
    tags: ["Shopify Architecture", "3D Product Stage", "Conversion UX"],
    heroImage: "/src/assets/images/case_ecommerce_atelier_1796485203112.jpg",
    heroImageAlt: "Minimalist matte-black and amber glass skincare bottles on obsidian stone",
    visualScheme: "obsidian-amber",
    overview:
      "A flagship e-commerce demonstration built to show how luxury skincare brands can elevate online product presentation beyond static catalog grids.",
    businessContext:
      "Independent personal-care and botanical brands often lose perceived value when placed inside generic storefront templates that fail to communicate formulation craft.",
    challenge:
      "Present detailed ingredient rituals, variant finishes, and multi-step routine bundles without overwhelming mobile or desktop shoppers.",
    approach:
      "Structured the storefront around a calm editorial rhythm: sensory hero framing, interactive 3D packaging inspection, guided routine pairing, and transparent checkout readiness.",
    creativeDirection:
      "Obsidian stone surfaces paired with warm amber glass, crisp silver typography, and restrained cyan active states.",
    implementation:
      "Modular storefront section schema, procedural WebGL bottle showcase with live finish switching, and semantic product metadata structured for search clarity.",
    deliverables: [
      "Storefront Information Architecture",
      "Interactive 3D Product Demonstration",
      "Collection & Product Detail Layout System",
      "Mobile-First Cart Drawer UX",
    ],
    gallery: [
      {
        title: "Hero Merchandising Frame",
        caption: "Editorial lighting and surface contrast establish immediate material credibility.",
        image: "/src/assets/images/case_ecommerce_atelier_1796485203112.jpg",
      },
      {
        title: "Conversion Path Schematic",
        caption: "Clear progression from ritual discovery to single-click bundle configuration.",
        diagramType: "funnel",
      },
    ],
  },
  {
    slug: "kinetix-spatial-web-monolith",
    title: "Kinetix Architectural Web",
    classification: "Concept Exploration",
    category: "Web Development",
    year: "2027",
    summary:
      "A spatial business website system built around modular depth planes, editorial typography, and kinetic section transitions.",
    tags: ["Spatial UI", "React & TypeScript", "Editorial Layout"],
    heroImage: "/src/assets/images/case_architecture_web_1796485202800.jpg",
    heroImageAlt: "Dark graphite architectural monolith panels with electric cyan light seams",
    visualScheme: "cyan-monolith",
    overview:
      "An exploration of how B2B and creative service companies can present complex capabilities through architectural clarity instead of repetitive marketing cards.",
    businessContext:
      "Service firms frequently struggle to differentiate when every competitor uses the same three-column feature box layout.",
    challenge:
      "Maintain effortless scannability and accessibility while introducing genuine spatial depth and purposeful motion.",
    approach:
      "Replaced flat box stacks with asymmetrical hairline grids, indexed editorial chapters, and disciplined scroll pacing.",
    creativeDirection:
      "Graphite architectural slabs accented with fine electric-cyan structural seams and balanced geometric sans-serif headings.",
    implementation:
      "Component-driven layout primitives, accessible keyboard navigation, and reduced-motion fallbacks across every transition.",
    deliverables: [
      "Design System & Typographic Scale",
      "Modular Architectural Page Templates",
      "Interactive Capability Index",
    ],
    gallery: [
      {
        title: "Spatial Monolith Composition",
        caption: "Depth separation achieved through controlled light planes rather than heavy shadows.",
        image: "/src/assets/images/case_architecture_web_1796485202800.jpg",
      },
      {
        title: "Semantic Document Hierarchy",
        caption: "Structured heading and landmark architecture for accessibility and SEO.",
        diagramType: "wireframe",
      },
    ],
  },
  {
    slug: "aether-acoustics-launch-film",
    title: "Aether Acoustics Campaign",
    classification: "Concept Exploration",
    category: "Creative Production",
    year: "2027",
    summary:
      "Commercial art direction and promotional launch narrative for precision brushed-titanium audio hardware.",
    tags: ["Creative Direction", "Visual Campaign", "Product Storytelling"],
    heroImage: "/src/assets/images/case_creative_campaign_1796485203196.jpg",
    heroImageAlt: "Sculptural brushed titanium headphones suspended in atmospheric mist",
    visualScheme: "titanium-audio",
    overview:
      "A visual campaign concept demonstrating how promotional product frames and web launch storytelling reinforce each other.",
    businessContext:
      "Hardware products rely on tactile believability—visitors must feel the weight of aluminum, leather, and acoustic precision before reading a spec sheet.",
    challenge:
      "Bridge high-impact promotional visuals with fast-loading web storytelling that guides visitors directly toward pre-order or inquiry.",
    approach:
      "Choreographed a dark-studio lighting language where brushed metal edges catch cool cyan and silver rim highlights against clean negative space.",
    creativeDirection:
      "Cinematic 35mm contrast, atmospheric haze, and disciplined monochrome-plus-cyan color grading.",
    implementation:
      "Campaign storyboard sequence, hero launch visual framing, and synchronized product specification reveal.",
    deliverables: [
      "Campaign Visual Direction",
      "Hero Product Keyframes",
      "Launch Landing Narrative",
    ],
    gallery: [
      {
        title: "Key Promotional Frame",
        caption: "Suspended product silhouette engineered to highlight machined titanium hinges.",
        image: "/src/assets/images/case_creative_campaign_1796485203196.jpg",
      },
      {
        title: "Story-to-Action Flow",
        caption: "Connecting visual emotion directly to technical proof and purchase intent.",
        diagramType: "funnel",
      },
    ],
  },
  {
    slug: "web-anatomy-interactive-curriculum",
    title: "Website Anatomy Learning Lab",
    classification: "Demonstration Build",
    category: "Education",
    year: "2027",
    summary:
      "An interactive layered curriculum module teaching beginners how DNS, hosting, semantic HTML, and storefront UX connect.",
    tags: ["Technology Education", "Interactive Diagram", "First Principles"],
    heroImage: "/src/assets/images/case_learning_lab_1796485205103.jpg",
    heroImageAlt: "Four suspended translucent glass plates connected by silver rods and cyan light paths",
    visualScheme: "glass-matrix",
    overview:
      "Built directly for Calistus Smart Hub's educational mission: helping aspiring creators understand the underlying mechanics of the web instead of memorizing button clicks.",
    businessContext:
      "Many beginners jump straight into page builders without grasping what a domain, DNS record, server host, or semantic document actually does.",
    challenge:
      "Make invisible infrastructure concepts—like DNS resolution, hosting environments, and semantic structure—visually intuitive and memorable.",
    approach:
      "Created an explorable four-layer architectural stack where learners click each stratum to inspect real-world analogies, structural responsibilities, and practical exercises.",
    creativeDirection:
      "Translucent glass strata linked by vertical optical conduits—visually echoing layered system architecture.",
    implementation:
      "Interactive layer state machine embedded directly inside the Learning & Teaching experience on this site.",
    deliverables: [
      "Four-Track Digital Curriculum",
      "Interactive Website Anatomy Explorer",
      "Practical Beginner Exercises",
    ],
    gallery: [
      {
        title: "Layered System Sculpture",
        caption: "Visual metaphor separating network resolution, hosting, structure, and interface.",
        image: "/src/assets/images/case_learning_lab_1796485205103.jpg",
      },
      {
        title: "System Stack Breakdown",
        caption: "How user requests travel from domain lookup to rendered interface.",
        diagramType: "layers",
      },
    ],
  },
  {
    slug: "northstar-commerce-growth-blueprint",
    title: "Northstar Positioning & Funnel System",
    classification: "Concept Exploration",
    category: "Digital Strategy",
    year: "2027",
    summary:
      "A strategic digital positioning and acquisition blueprint aligning brand messaging, email capture, and storefront conversion.",
    tags: ["Business Strategy", "Sales Funnels", "Email Retention"],
    heroImageAlt: "Architectural digital strategy and funnel blueprint schematic",
    visualScheme: "strategy-grid",
    overview:
      "A demonstration framework showing how Calistus Smart Hub diagnoses positioning gaps before redesigning a business website or store.",
    businessContext:
      "Traffic alone cannot fix unclear positioning, weak offer hierarchy, or disconnected email follow-up.",
    challenge:
      "Unify brand voice, landing page clarity, lead capture, and retention emails into one coherent commercial system.",
    approach:
      "Audited the customer decision timeline into four clear checkpoints: Awareness hook, Credibility proof, Guided selection, and Post-visit nurture.",
    creativeDirection:
      "Clean structural diagrams, crisp tabular checkpoints, and restrained cobalt-blue diagnostic accents.",
    implementation:
      "Interactive strategy scoping model paired with actionable funnel templates for small and growing online businesses.",
    deliverables: [
      "Positioning & Value Messaging Matrix",
      "Acquisition-to-Retention Funnel Map",
      "Storefront Trust Audit Checklist",
    ],
    gallery: [
      {
        title: "Funnel Architecture",
        caption: "Connecting acquisition channels to landing clarity and repeat retention.",
        diagramType: "funnel",
      },
      {
        title: "Modular Page Wireframe",
        caption: "Priority content order built around buyer questions.",
        diagramType: "wireframe",
      },
    ],
  },
  {
    slug: "csh-orbital-universe-engine",
    title: "CSH Digital Universe Engine",
    classification: "Demonstration Build",
    category: "Experiments",
    year: "2027",
    summary:
      "Real-time WebGL procedural geometry rig with damped spatial camera choreography and software-GL adaptive pacing.",
    tags: ["Three.js", "WebGL", "Procedural Geometry"],
    heroImageAlt: "Procedural metallic and crystal spatial sculpture schematic",
    visualScheme: "spatial-core",
    overview:
      "The living spatial centerpiece powering this portfolio—engineered with procedural Three.js geometry, physical materials, and frame-rate-independent camera damping.",
    businessContext:
      "Demonstrates how interactive 3D environments can elevate brand memorability without sacrificing page responsiveness or accessibility.",
    challenge:
      "Deliver metallic reflections, optical glass layers, and orbital node interaction cleanly across both hardware GPUs and software-rendered browsers.",
    approach:
      "Assembled multi-part procedural groups using LatheGeometry, ExtrudeGeometry, TubeGeometry, and RoomEnvironment IBL with zero external texture dependencies.",
    creativeDirection:
      "Midnight obsidian space, brushed titanium rings, optical crystal core, and calibrated cyan/ultraviolet energy conduits.",
    implementation:
      "Isolated React ref canvas lifecycle, zero-allocation animation loop, exponential camera damping, and accessible DOM controls.",
    deliverables: [
      "Procedural Three.js Sculpture System",
      "Spatial Camera & Raycasting Controller",
      "Adaptive Performance Pipeline",
    ],
    gallery: [
      {
        title: "Layered Scene Architecture",
        caption: "Separation of isolated WebGL canvas, spatial state math, and accessible DOM overlay.",
        diagramType: "layers",
      },
    ],
  },
];
