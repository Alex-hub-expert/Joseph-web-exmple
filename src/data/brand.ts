export interface BrandDimension {
  id: "creator" | "strategist" | "educator" | "innovator";
  index: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: "Discover" | "Understand" | "Strategize" | "Create" | "Refine" | "Evolve";
  summary: string;
  keyQuestions: string[];
  outputFocus: string;
}

export const BRAND_PROFILE = {
  name: "Calistus Smart Hub",
  shortName: "CSH",
  founderName: "Calistus",
  title: "Full-Stack Digital Creative",
  heroHeadline: "Ideas into experiences. Technology into opportunities.",
  heroSubtitle:
    "A full-stack digital creative exploring the intersection of commerce, creativity, technology and business.",
  positioningHeadline:
    "Building digital experiences where technology, creativity and business meet.",
  positioningStatement:
    "I don't just create websites. I understand the business, the experience, the technology and the opportunities behind them.",
  brandPhilosophy:
    "Technology should not simply look impressive. It should solve problems, communicate ideas, create opportunities and make businesses better.",
  personalImageUrl:
    "https://uploads.onecompiler.io/444u7b3dy/1796480777552/photo_converted.jpeg",
  personalImageAlt: "Portrait of Calistus, founder of Calistus Smart Hub",
};

export const COMMERCE_CAPABILITIES = [
  {
    name: "Shopify Development",
    detail: "Custom theme architecture, storefront sections, metafields, and merchant-ready setups.",
  },
  {
    name: "Online Storefront Design",
    detail: "Editorial product hierarchy designed to build trust and guide confident purchasing.",
  },
  {
    name: "E-commerce Redesign",
    detail: "Transforming cluttered templates into cohesive, conversion-focused buying journeys.",
  },
  {
    name: "Product Presentation",
    detail: "Interactive 3D previews, variant storytelling, and crisp art-directed product framing.",
  },
  {
    name: "Customer Experience",
    detail: "Frictionless discovery, intuitive navigation, clear sizing/specs, and mobile cart clarity.",
  },
  {
    name: "Store Optimization",
    detail: "Speed discipline, semantic structure, clean checkout paths, and merchandising flow.",
  },
  {
    name: "Digital Commerce Strategy",
    detail: "Aligning offers, bundles, storytelling, and retention funnels with business goals.",
  },
];

export const DIGITAL_CREATION_CAPABILITIES = [
  "Business websites",
  "Landing pages",
  "Interactive websites",
  "Website development",
  "Digital brand presentation",
];

export const CREATIVE_PRODUCTION_CAPABILITIES = [
  "Cinematic brand storytelling",
  "Product promotional videos",
  "Visual campaigns",
  "Creative direction",
  "Digital content",
];

export const BRAND_DIMENSIONS: BrandDimension[] = [
  {
    id: "creator",
    index: "01",
    title: "The Creator",
    subtitle: "Commerce · Web · Visual Storytelling",
    description:
      "Building e-commerce websites, business websites, digital experiences, visual content and creative productions.",
    focusPoints: [
      "Custom Shopify and storefront craftsmanship",
      "Architectural web interfaces with spatial depth",
      "Promotional visuals and brand storytelling",
    ],
  },
  {
    id: "strategist",
    index: "02",
    title: "The Strategist",
    subtitle: "Positioning · Opportunity · Growth",
    description:
      "Understanding businesses, identifying opportunities, improving online positioning and exploring practical digital growth strategies.",
    focusPoints: [
      "Clarifying value propositions before designing screens",
      "Mapping customer discovery and sales funnel logic",
      "Turning websites into commercial assets",
    ],
  },
  {
    id: "educator",
    index: "03",
    title: "The Educator",
    subtitle: "Foundations · Critical Thinking · Practice",
    description:
      "Teaching people to understand technology, develop practical digital skills, think critically and approach digital projects with knowledge rather than simply following instructions.",
    focusPoints: [
      "Demystifying how websites, domains, and DNS work",
      "Bridging design tools with real business reasoning",
      "Practical project-based exercises for beginners",
    ],
  },
  {
    id: "innovator",
    index: "04",
    title: "The Innovator",
    subtitle: "3D Web · AI Systems · Spatial UI",
    description:
      "Exploring AI, interactive technology, immersive interfaces, creative experiments and new ways of solving digital problems.",
    focusPoints: [
      "Interactive Three.js & WebGL digital environments",
      "Deep-reasoning AI scoping and discovery tools",
      "Prototyping tactile interfaces that invite exploration",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    stepNumber: "01",
    title: "Discover",
    summary:
      "Uncover the true business context, audience expectations, product strengths, and commercial bottlenecks.",
    keyQuestions: [
      "What problem does the customer actually need solved?",
      "Where is trust currently won or lost online?",
    ],
    outputFocus: "Business & Audience Discovery Brief",
  },
  {
    id: "understand",
    stepNumber: "02",
    title: "Understand",
    summary:
      "Connect technical requirements with customer psychology so every design decision has a clear reason.",
    keyQuestions: [
      "What makes this offer distinct in its market?",
      "Which digital touchpoints carry the highest leverage?",
    ],
    outputFocus: "Experience & Information Architecture",
  },
  {
    id: "strategize",
    stepNumber: "03",
    title: "Strategize",
    summary:
      "Define storefront hierarchy, storytelling sequence, platform choices, and conversion pathways.",
    keyQuestions: [
      "How should visitors progress from curiosity to action?",
      "What systems keep the site maintainable long-term?",
    ],
    outputFocus: "Digital Commerce & Content Blueprint",
  },
  {
    id: "create",
    stepNumber: "04",
    title: "Create",
    summary:
      "Craft the visual identity, 3D or interactive scenes, responsive frontend, and storefront implementation.",
    keyQuestions: [
      "Does the motion reinforce meaning rather than distract?",
      "Is every product or message presented with clarity?",
    ],
    outputFocus: "Interactive Build & Visual Production",
  },
  {
    id: "refine",
    stepNumber: "05",
    title: "Refine",
    summary:
      "Test across devices, tighten performance, verify accessibility, and polish micro-interactions.",
    keyQuestions: [
      "Are mobile shoppers able to act effortlessly?",
      "Does everything hold up under real-world interaction?",
    ],
    outputFocus: "Cross-Device Verification & Polish",
  },
  {
    id: "evolve",
    stepNumber: "06",
    title: "Evolve",
    summary:
      "Empower founders and learners to understand, manage, promote, and grow what has been built.",
    keyQuestions: [
      "Can the business owner operate and update with confidence?",
      "What is the next commercial or creative opportunity?",
    ],
    outputFocus: "Growth Handover & Ongoing Iteration",
  },
];
