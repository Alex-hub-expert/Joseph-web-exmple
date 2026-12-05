export interface TeachingArea {
  id: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  topics: string[];
  practicalExercise: {
    title: string;
    goal: string;
    steps: string[];
  };
}

export interface AnatomyLayer {
  id: string;
  layerNumber: string;
  name: string;
  analogy: string;
  explanation: string;
  whyItMatters: string;
  keyConcepts: string[];
}

export const LEARNING_PHILOSOPHY = {
  headline: "Understanding technology. Teaching people to think differently.",
  positioning: "Digital educator and practical technology instructor.",
  coreQuote:
    "I want people to understand what they are doing, why they are doing it and how technology solves real problems. I teach understanding and practical thinking, not just tool operation.",
  principlesComparison: [
    {
      aspect: "Approach to Tools",
      surfaceLearning: "Memorizing where buttons live inside one specific software platform.",
      principleFirst: "Understanding layout logic, user flow, and structure so any tool becomes intuitive.",
    },
    {
      aspect: "Website Creation",
      surfaceLearning: "Dragging sections into a template until it looks busy.",
      principleFirst: "Organizing visual hierarchy, semantic structure, and purpose around a business goal.",
    },
    {
      aspect: "Infrastructure",
      surfaceLearning: "Treating domains, hosting, and DNS as mysterious technical jargon.",
      principleFirst: "Knowing exactly how addresses, servers, and files work together to put ideas online.",
    },
    {
      aspect: "Problem Solving",
      surfaceLearning: "Copying tutorials step by step without knowing why something broke.",
      principleFirst: "Diagnosing causes systematically and adapting solutions to new contexts.",
    },
  ],
};

export const TEACHING_AREAS: TeachingArea[] = [
  {
    id: "website-foundations",
    index: "01",
    name: "Website Design Foundations",
    tagline: "How the web actually works from address bar to visual layout",
    summary:
      "Build true technical literacy before touching advanced builders—covering architecture, infrastructure, structure, and search semantics.",
    topics: [
      "What websites are and how they work",
      "Types of websites",
      "Visual anatomy of a website",
      "Website components and structure",
      "Domains and hosting",
      "DNS fundamentals",
      "Design and development processes",
      "SEO and semantic structure",
    ],
    practicalExercise: {
      title: "Deconstruct a Live Business Homepage",
      goal: "Map the structural skeleton of a real website into clear zones before designing anything.",
      steps: [
        "Identify the primary header zones, hero value proposition, proof blocks, and conversion CTA.",
        "Outline the semantic heading tree (H1 -> H2 -> H3) and inspect how search engines read it.",
        "Trace the domain's DNS path from registrar to hosting server.",
      ],
    },
  },
  {
    id: "digital-business",
    index: "02",
    name: "Digital Business Skills",
    tagline: "Connecting digital craftsmanship to real commercial clarity",
    summary:
      "Learn how online businesses position offers, structure value, and communicate credibly to real customers.",
    topics: [
      "Business fundamentals",
      "Digital business development",
      "Online positioning",
      "Presentation skills",
    ],
    practicalExercise: {
      title: "Craft a 60-Second Positioning Statement",
      goal: "Articulate who a digital business serves, what problem it solves, and why it is credible.",
      steps: [
        "Define the target customer's urgent need in plain everyday language.",
        "Strip away vague buzzwords and pair each claim with tangible proof.",
        "Present the offer in a clean 3-slide visual narrative.",
      ],
    },
  },
  {
    id: "digital-marketing",
    index: "03",
    name: "Digital Marketing",
    tagline: "Turning attention into trust and structured customer journeys",
    summary:
      "Understand how promotion, email systems, and sales funnels work together to sustain an online business.",
    topics: [
      "Email marketing",
      "Sales funnels",
      "Business promotion",
      "Online customer acquisition concepts",
    ],
    practicalExercise: {
      title: "Design a 3-Stage Acquisition Funnel",
      goal: "Connect an external promotion post to a focused landing experience and follow-up sequence.",
      steps: [
        "Write one curiosity-driven social or search hook aligned with a single offer.",
        "Sketch the landing page section sequence needed to answer buyer objections.",
        "Draft a 3-part welcome email flow that teaches before pitching.",
      ],
    },
  },
  {
    id: "creative-skills",
    index: "04",
    name: "Creative Skills",
    tagline: "Communicating ideas with visual clarity and commercial taste",
    summary:
      "Develop practical visual judgment—typography balance, contrast, composition, and accessible design tools.",
    topics: [
      "Graphic design",
      "Canva practice",
      "Visual communication",
      "Creative digital production",
    ],
    practicalExercise: {
      title: "Typography & Contrast Redesign Challenge",
      goal: "Transform a cluttered promotional flyer into a clean, balanced brand asset.",
      steps: [
        "Limit the layout to two fonts, one primary focal image, and a 60-30-10 color split.",
        "Establish unmistakable reading order from headline to action detail.",
        "Export responsive formats for web hero and social square cleanly.",
      ],
    },
  },
];

export const WEBSITE_ANATOMY_LAYERS: AnatomyLayer[] = [
  {
    id: "domain-dns",
    layerNumber: "01",
    name: "Domain & DNS Resolution",
    analogy: "The street address and global phonebook",
    explanation:
      "When someone types a domain name, DNS (Domain Name System) translates that memorable name into the server's numerical IP address.",
    whyItMatters:
      "Understanding A records, CNAMEs, and nameservers prevents downtime and gives you control when connecting stores, email, and custom domains.",
    keyConcepts: ["Domain Registrar", "DNS Records (A / CNAME / MX)", "SSL / HTTPS Encryption"],
  },
  {
    id: "hosting-server",
    layerNumber: "02",
    name: "Hosting & Server Environment",
    analogy: "The building and utility infrastructure",
    explanation:
      "Hosting computers store your website's code, images, and application logic, delivering them across the network whenever a visitor arrives.",
    whyItMatters:
      "Choosing the right hosting—static edge CDN, managed e-commerce platform, or full-stack server—directly affects speed, reliability, and cost.",
    keyConcepts: ["Static vs. Dynamic Hosting", "Edge CDN Caching", "API Endpoints"],
  },
  {
    id: "semantic-structure",
    layerNumber: "03",
    name: "Semantic HTML & SEO Structure",
    analogy: "The architectural blueprint and room labeling",
    explanation:
      "Semantic tags (<header>, <main>, <article>, <h1>–<h3>) organize content by meaning rather than just visual appearance.",
    whyItMatters:
      "Screen readers, keyboard users, and search engines rely on clean hierarchy to understand what your page is about.",
    keyConcepts: ["Heading Hierarchy", "Accessible Landmarks", "Structured Metadata"],
  },
  {
    id: "visual-interface",
    layerNumber: "04",
    name: "Visual Design & Interaction Layer",
    analogy: "The interior lighting, signage, and spatial flow",
    explanation:
      "Typography, spacing, color contrast, responsive grids, and purposeful motion guide human attention effortlessly.",
    whyItMatters:
      "Visitors form trust judgments in seconds. Visual restraint and clarity make complex offerings feel approachable.",
    keyConcepts: ["Grid & Whitespace Rhythm", "Responsive Breakpoints", "Intentional Motion"],
  },
  {
    id: "commerce-logic",
    layerNumber: "05",
    name: "Business & Commerce Logic",
    analogy: "The showroom experience and checkout desk",
    explanation:
      "Product framing, pricing clarity, trust cues, inquiry forms, and payment workflows turn passive readers into active customers.",
    whyItMatters:
      "A beautiful website that hides the next step fails the business. Every section should serve human understanding and clear action.",
    keyConcepts: ["Value Positioning", "Conversion Pathways", "Analytics & Iteration"],
  },
];

export const FUTURE_WORKSHOP_TRACKS = [
  {
    title: "Foundations of Modern Websites",
    format: "Practical Workshop Track · Open for Custom Group & 1-on-1 Sessions",
    description:
      "A guided walkthrough taking beginners from zero technical background to understanding domains, hosting, structure, and building their first structured page.",
  },
  {
    title: "E-Commerce Storefront Thinking",
    format: "Practical Workshop Track · Store Owners & Aspiring Builders",
    description:
      "How to design online product pages, organize collections, improve buyer confidence, and connect storefront UX with practical promotion.",
  },
  {
    title: "Visual Communication & Digital Production",
    format: "Practical Workshop Track · Creative Beginners",
    description:
      "Hands-on design fundamentals using accessible tools like Canva alongside core principles of layout, hierarchy, and visual storytelling.",
  },
];
