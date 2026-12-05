import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BRAND_DIMENSIONS, BRAND_PROFILE } from "../data/brand";
import ResilientImage from "../components/ResilientImage";

export default function AboutPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-20">
        {/* === 1. PERSONAL EDITORIAL INTRODUCTION === */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0C1018]">
              <ResilientImage
                src={BRAND_PROFILE.personalImageUrl}
                alt={BRAND_PROFILE.personalImageAlt}
                fallbackTitle="Calistus"
                fallbackSubtitle="Calistus Smart Hub"
                objectPosition="top center"
                className="aspect-[3/4] w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/40 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="font-mono text-xs text-[#00D8FF]">
                  {BRAND_PROFILE.name}
                </p>
                <p className="text-sm font-medium text-[#EEF2F8]">
                  {BRAND_PROFILE.founderName} · {BRAND_PROFILE.title}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs text-[#00D8FF]">
              About Calistus Smart Hub
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#EEF2F8] leading-[1.1]">
              {BRAND_PROFILE.positioningHeadline}
            </h1>

            <p className="text-lg text-[#EEF2F8] leading-relaxed">
              {BRAND_PROFILE.positioningStatement}
            </p>

            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Calistus Smart Hub is a personal multidisciplinary creative brand built around a practical conviction: {BRAND_PROFILE.brandPhilosophy}
            </p>

            <p className="text-base text-[#94A3B8] leading-relaxed">
              My primary specialization is designing and developing e-commerce storefronts—particularly Shopify experiences—where product presentation, customer clarity, and commercial strategy reinforce each other. Alongside commerce and custom web builds, I direct visual brand storytelling, explore emerging interactive technologies, and teach beginners how digital systems work from the ground up.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#EEF2F8] border border-white/15 hover:border-white/35 transition-colors"
              >
                Explore Selected Work
              </Link>
            </div>
          </div>
        </section>

        {/* === 2. FOUR BRAND DIMENSIONS === */}
        <section className="space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00D8FF] mb-2">
              The Four Dimensions of CSH
            </p>
            <h2 className="text-3xl font-semibold text-[#EEF2F8]">
              Four perspectives inside one creative practice.
            </h2>
            <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
              Rather than operating as an isolated contractor, I bring four complementary roles to every project and educational session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_DIMENSIONS.map((dim) => (
              <article
                key={dim.id}
                className="rounded-2xl border border-white/10 bg-[#0C1018] p-7 space-y-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#00D8FF] tabular-nums">
                    {dim.index}
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    {dim.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-[#EEF2F8]">{dim.title}</h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {dim.description}
                </p>
                <ul className="pt-3 border-t border-white/10 space-y-2">
                  {dim.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="text-xs text-[#94A3B8] pl-3 border-l border-white/20"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
