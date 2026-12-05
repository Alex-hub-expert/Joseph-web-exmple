import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BRAND_DIMENSIONS,
  BRAND_PROFILE,
  COMMERCE_CAPABILITIES,
  CREATIVE_PRODUCTION_CAPABILITIES,
  DIGITAL_CREATION_CAPABILITIES,
} from "../data/brand";
import { PORTFOLIO_PROJECTS } from "../data/projects";
import type { UniverseNodeId } from "../lib/universe";
import DigitalUniverseCanvas from "../three/DigitalUniverseCanvas";
import CommerceShowcase3D from "../three/CommerceShowcase3D";
import ProcessTimeline from "../components/ProcessTimeline";
import LearningAnatomyLab from "../components/LearningAnatomyLab";
import StrategyStudioPanel from "../components/StrategyStudioPanel";
import ResilientImage from "../components/ResilientImage";
import ProjectVisualDiagram from "../components/ProjectVisualDiagram";

const CREATIVE_FRAMES = [
  {
    id: "hardware",
    label: "01. Commercial Product Framing",
    title: "Tactile Hardware Launch Direction",
    caption:
      "Studio rim lighting and atmospheric depth engineered to communicate material quality before a specification is read.",
    image: "/src/assets/images/case_creative_campaign_1796485203196.jpg",
    alt: "Sculptural brushed titanium headphones in atmospheric studio lighting",
  },
  {
    id: "atelier",
    label: "02. E-Commerce Product Storytelling",
    title: "Luxury Botanical Storefront Imagery",
    caption:
      "Controlled contrast between matte obsidian packaging, translucent amber glass, and natural stone surfaces.",
    image: "/src/assets/images/case_ecommerce_atelier_1796485203112.jpg",
    alt: "Minimalist matte-black and amber glass bottles on dark stone plinth",
  },
  {
    id: "spatial",
    label: "03. Architectural Brand Worlds",
    title: "Spatial Monolith Digital Environment",
    caption:
      "Translating physical exhibition architecture into coherent brand interfaces and launch sequences.",
    image: "/src/assets/images/case_architecture_web_1796485202800.jpg",
    alt: "Dark graphite monolith display panels with electric cyan light lines",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedNodeId, setSelectedNodeId] = useState<UniverseNodeId | null>(null);
  const [activeDimensionIdx, setActiveDimensionIdx] = useState(0);
  const [activeCreativeIdx, setActiveCreativeIdx] = useState(0);

  const handleScrollToSection = (anchor: string) => {
    const id = anchor.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 4);
  const activeDimension = BRAND_DIMENSIONS[activeDimensionIdx];
  const activeFrame = CREATIVE_FRAMES[activeCreativeIdx];

  return (
    <main>
      {/* === 1. HERO: THE CSH DIGITAL UNIVERSE === */}
      <section
        id="hero"
        className="relative w-full h-[calc(100vh-4rem)] min-h-[640px] max-h-[960px] overflow-hidden border-b border-white/10"
      >
        <DigitalUniverseCanvas
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
          onNavigateRoute={(route) => navigate(route)}
          onScrollToSection={handleScrollToSection}
        />

        {/* Measured scrim behind typography without blocking 3D viewport center/right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-[#06080D]/80 via-[#06080D]/30 to-transparent md:bg-gradient-to-r md:from-[#06080D]/85 md:via-[#06080D]/40 md:to-transparent"
        />

        {/* Editorial Hero Overlay (pointer-events-none wrapper preserves full 3D orbit/click) */}
        <div className="pointer-events-none relative z-10 mx-auto max-w-[1360px] h-full px-5 md:px-8 pt-10 md:pt-16 pb-28 flex flex-col justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00D8FF] tracking-wide mb-4">
              {BRAND_PROFILE.name} · {BRAND_PROFILE.title}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#EEF2F8]">
              {BRAND_PROFILE.heroHeadline}
            </h1>
            <p className="mt-4 text-base md:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
              {BRAND_PROFILE.heroSubtitle}
            </p>

            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setSelectedNodeId((prev) => prev ?? "commerce")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors whitespace-nowrap shrink-0"
              >
                Explore My Universe
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#EEF2F8] bg-[#0C1018]/90 border border-white/20 hover:border-[#00D8FF]/60 transition-colors whitespace-nowrap shrink-0"
              >
                Start a Conversation
              </Link>
            </div>
          </div>

          <p className="hidden md:block font-mono text-xs text-[#64748B]">
            Drag to orbit · Select any orbital node or dock tab to inspect a capability
          </p>
        </div>
      </section>

      {/* === 2. INTRODUCTION & FOUR BRAND DIMENSIONS === */}
      <section id="introduction" className="py-20 md:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#00D8FF] mb-3">
                01. Brand Positioning
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                More than digital creation. A way of thinking.
              </h2>
              <p className="mt-5 text-base text-[#CBD5E1] leading-relaxed">
                I bring technology, creative thinking and business understanding together to build meaningful digital experiences and help people explore new possibilities.
              </p>
              <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed">
                {BRAND_PROFILE.positioningStatement}
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#00D8FF] hover:text-[#38E2FF] transition-colors"
                >
                  Read the philosophy behind CSH
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Interactive 4 Brand Dimensions Explorer */}
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0C1018] p-6 md:p-8">
              <div
                role="tablist"
                aria-label="Four dimensions of Calistus Smart Hub"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-6 border-b border-white/10"
              >
                {BRAND_DIMENSIONS.map((dim, idx) => {
                  const active = idx === activeDimensionIdx;
                  return (
                    <button
                      key={dim.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDimensionIdx(idx)}
                      className={`px-3 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? "bg-[#111827] border border-[#00D8FF]/60 text-[#EEF2F8]"
                          : "border border-transparent text-[#94A3B8] hover:text-[#EEF2F8] hover:bg-white/5"
                      }`}
                    >
                      <span className="block font-mono text-[11px] text-[#00D8FF] tabular-nums">
                        {dim.index}
                      </span>
                      <span className="block text-sm font-medium mt-0.5 truncate">
                        {dim.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" className="pt-6 space-y-4">
                <p className="font-mono text-xs text-[#94A3B8]">{activeDimension.subtitle}</p>
                <h3 className="text-2xl font-semibold text-[#EEF2F8]">
                  {activeDimension.title}
                </h3>
                <p className="text-base text-[#CBD5E1] leading-relaxed">
                  {activeDimension.description}
                </p>
                <ul className="pt-3 space-y-2 border-t border-white/10">
                  {activeDimension.focusPoints.map((pt) => (
                    <li key={pt} className="text-sm text-[#94A3B8] pl-4 border-l border-white/20">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === 3. PRIMARY SPECIALIZATION: E-COMMERCE & 3D STOREFRONT === */}
      <section id="commerce" className="py-20 md:py-28 border-b border-white/10 bg-[#080B12]">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#00D8FF] mb-3">
              02. Primary Specialization · E-Commerce Architecture
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
              Where commerce becomes an experience.
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
              An online store should do far more than display prices in a grid. I design and build storefronts—with deep focus on Shopify development and custom product presentation—that elevate brand perception and turn browsing into confident buying.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7">
              <CommerceShowcase3D />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {COMMERCE_CAPABILITIES.map((cap) => (
                  <div key={cap.name} className="py-3.5">
                    <h3 className="text-sm font-semibold text-[#EEF2F8]">{cap.name}</h3>
                    <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/work?category=E-commerce"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#EEF2F8] text-[#06080D] hover:bg-[#00D8FF] transition-colors"
                >
                  Explore Commerce Work
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="text-xs font-medium text-[#CBD5E1] hover:text-[#00D8FF] transition-colors"
                >
                  Discuss a Storefront Build
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === 4. DIGITAL CREATION & ARCHITECTURAL INTERFACES === */}
      <section id="digital-creation" className="py-20 md:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#2E6BFF] mb-3">
                  03. Web Architecture &amp; Interfaces
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                  Digital experiences without ordinary boundaries.
                </h2>
                <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
                  From high-clarity business websites to interactive product launches, every layout is architected around narrative hierarchy, technical performance, and recognizable visual identity.
                </p>
              </div>

              <ul className="space-y-3 pt-2">
                {DIGITAL_CREATION_CAPABILITIES.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 pb-3 border-b border-white/10 text-sm text-[#EEF2F8]"
                  >
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0C1018]">
                <ResilientImage
                  src="/src/assets/images/case_architecture_web_1796485202800.jpg"
                  alt="Dark architectural web monolith showcase"
                  fallbackTitle="Spatial Web Interface Architecture"
                  fallbackSubtitle="CSH Digital Creation"
                  className="aspect-16/9 w-full"
                />
                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                  <div>
                    <p className="text-sm font-medium text-[#EEF2F8]">
                      Structured Depth Over Flat Templates
                    </p>
                    <p className="text-xs text-[#94A3B8] mt-1">
                      Semantic HTML, responsive grids, and purposeful motion built in TypeScript.
                    </p>
                  </div>
                  <Link
                    to="/work?category=Web%20Development"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00D8FF] hover:text-[#38E2FF] whitespace-nowrap shrink-0"
                  >
                    View Web Projects
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === 5. CREATIVE PRODUCTION MEDIA GALLERY === */}
      <section id="creative-production" className="py-20 md:py-28 border-b border-white/10 bg-[#080B12]">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#7C5CFF] mb-3">
                04. Creative Production &amp; Visual Direction
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                Make ideas impossible to overlook.
              </h2>
              <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
                {CREATIVE_PRODUCTION_CAPABILITIES.join(" · ")} — unified under one creative direction so your visual assets and website speak the exact same language.
              </p>
            </div>
            <Link
              to="/work?category=Creative%20Production"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EEF2F8] hover:text-[#00D8FF] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Production Work
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-white/12 bg-[#0C1018]">
              <ResilientImage
                src={activeFrame.image}
                alt={activeFrame.alt}
                fallbackTitle={activeFrame.title}
                fallbackSubtitle="CSH Creative Production"
                className="aspect-16/9 w-full"
              />
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                {CREATIVE_FRAMES.map((frame, idx) => {
                  const active = idx === activeCreativeIdx;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setActiveCreativeIdx(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors ${
                        active
                          ? "bg-[#111827] border-[#7C5CFF]/70 text-[#EEF2F8]"
                          : "bg-[#0C1018] border-white/10 text-[#94A3B8] hover:border-white/25 hover:text-[#EEF2F8]"
                      }`}
                    >
                      <p className="font-mono text-[11px] text-[#7C5CFF]">{frame.label}</p>
                      <p className="text-sm font-medium mt-1">{frame.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 rounded-xl border border-white/10 bg-[#0C1018]">
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeFrame.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === 6. BUSINESS STRATEGY & GEMINI HIGH-THINKING DISCOVERY === */}
      <section id="business-strategy" className="py-20 md:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00D8FF] mb-3">
              05. Commercial &amp; Digital Strategy
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
              Understand the business behind the website.
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
              Great visual design cannot rescue unclear positioning. Before designing interfaces, I examine customer intent, product clarity, promotional channels, and conversion logic.
            </p>
          </div>

          <StrategyStudioPanel />
        </div>
      </section>

      {/* === 7. LEARNING & TEACHING PREVIEW === */}
      <section id="learning" className="py-20 md:py-28 border-b border-white/10 bg-[#080B12]">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#00D8FF] mb-3">
                06. Practical Technology Education
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                Understanding technology. Teaching people to think differently.
              </h2>
              <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
                Education is a core pillar of Calistus Smart Hub—helping beginners grasp how websites, domains, DNS, business systems, and visual tools actually work rather than memorizing step-by-step clicks.
              </p>
            </div>
            <Link
              to="/learning"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Learning and Teaching
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <LearningAnatomyLab />
        </div>
      </section>

      {/* === 8. INNOVATION LAB === */}
      <section id="innovation" className="py-20 md:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs text-[#7C5CFF]">
                07. Creative Technology &amp; Experiments
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                The future is a space to experiment.
              </h2>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                Ongoing explorations into real-time WebGL product presentation, AI-assisted business scoping, and spatial interfaces that invite active curiosity.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div>
                  <h3 className="text-sm font-semibold text-[#EEF2F8]">
                    Interactive 3D Commerce
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                    Procedural Three.js scenes tuned for smooth frame pacing and mobile hardware resilience.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#EEF2F8]">
                    Deep-Reasoning AI Flows
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                    Structured problem diagnosis connecting technical architecture with real business decisions.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src="/src/assets/images/case_learning_lab_1796485205103.jpg"
                alt="Translucent architectural glass plates connected by cyan optical light paths"
                fallbackTitle="Spatial Systems & Layered Web Experiments"
                fallbackSubtitle="CSH Innovation Lab"
                className="aspect-4/3 w-full rounded-2xl border border-white/12"
              />
            </div>
          </div>
        </div>
      </section>

      {/* === 9. SELECTED WORK PREVIEW === */}
      <section id="selected-work" className="py-20 md:py-28 border-b border-white/10 bg-[#080B12]">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#00D8FF] mb-3">
                08. Selected Work &amp; Explorations
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                Ideas made tangible.
              </h2>
              <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
                Demonstration builds and concept explorations designed to illustrate how commerce, architecture, storytelling, and education come together.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#00D8FF] hover:text-[#38E2FF] whitespace-nowrap shrink-0"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="group rounded-2xl border border-white/10 bg-[#0C1018] overflow-hidden hover:border-[#00D8FF]/50 transition-colors flex flex-col"
              >
                <Link to={`/work/${project.slug}`} className="block aspect-16/10 overflow-hidden">
                  {project.heroImage ? (
                    <ResilientImage
                      src={project.heroImage}
                      alt={project.heroImageAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.category}
                      className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <ProjectVisualDiagram
                      scheme={project.visualScheme}
                      diagramType="layers"
                      title={project.title}
                    />
                  )}
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono">
                      <span className="text-[#00D8FF]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.classification}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#EEF2F8] mt-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="hover:text-[#00D8FF] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed mt-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#64748B]">
                      {project.tags.join(" · ")}
                    </span>
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#EEF2F8] group-hover:text-[#00D8FF] whitespace-nowrap shrink-0"
                    >
                      Inspect Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* === 10. PROCESS TIMELINE === */}
      <section id="process" className="py-20 md:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00D8FF] mb-3">
              09. Methodology
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
              From understanding to execution.
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
              Every engagement follows a deliberate six-phase progression—ensuring business clarity guides every technical and visual choice.
            </p>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* === 11. CONTACT CTA === */}
      <section id="contact-cta" className="py-20 md:py-28 bg-[#080B12]">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="rounded-2xl border border-white/12 bg-[#0C1018] p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#00D8FF] mb-3">
                10. Collaboration &amp; Inquiries
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#EEF2F8]">
                Have an idea? Let&apos;s build something meaningful.
              </h2>
              <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
                Whether you are launching an e-commerce store, rethinking your business website, producing a brand narrative, or exploring practical digital training, let&apos;s start a focused conversation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors whitespace-nowrap"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/learning"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium text-[#EEF2F8] border border-white/15 hover:border-white/35 transition-colors whitespace-nowrap"
              >
                Explore Learning
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
