import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import {
  FUTURE_WORKSHOP_TRACKS,
  LEARNING_PHILOSOPHY,
  TEACHING_AREAS,
} from "../data/learning";
import LearningAnatomyLab from "../components/LearningAnatomyLab";
import ResilientImage from "../components/ResilientImage";

export default function LearningPage() {
  const [selectedAreaId, setSelectedAreaId] = useState(TEACHING_AREAS[0].id);
  const [exerciseOpen, setExerciseOpen] = useState(true);

  const activeArea =
    TEACHING_AREAS.find((a) => a.id === selectedAreaId) ?? TEACHING_AREAS[0];

  return (
    <main className="py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-20">
        {/* === 1. HERO & TEACHING PHILOSOPHY === */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-white/10">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs text-[#00D8FF]">
              {LEARNING_PHILOSOPHY.positioning}
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#EEF2F8] leading-[1.1]">
              {LEARNING_PHILOSOPHY.headline}
            </h1>
            <blockquote className="text-lg text-[#CBD5E1] leading-relaxed pt-2">
              &ldquo;{LEARNING_PHILOSOPHY.coreQuote}&rdquo;
            </blockquote>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#learning-pathway"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors"
              >
                Explore Learning Pathway
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact?type=Teaching%20%2F%20Workshop%20Inquiry"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#EEF2F8] border border-white/15 hover:border-[#00D8FF]/60 transition-colors"
              >
                Inquire About Training
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ResilientImage
              src="/src/assets/images/case_learning_lab_1796485205103.jpg"
              alt="Layered architectural glass model illustrating foundational digital understanding"
              fallbackTitle="First-Principles Technology Education"
              fallbackSubtitle="CSH Learning Lab"
              className="aspect-4/3 w-full rounded-2xl border border-white/12"
            />
          </div>
        </section>

        {/* === 2. INTERACTIVE WEBSITE ANATOMY LAB === */}
        <section aria-labelledby="anatomy-heading" className="space-y-6">
          <div>
            <p className="font-mono text-xs text-[#00D8FF] mb-2">
              01. Visual Foundations
            </p>
            <h2 id="anatomy-heading" className="text-3xl font-semibold text-[#EEF2F8]">
              Explore how a website actually works.
            </h2>
          </div>
          <LearningAnatomyLab />
        </section>

        {/* === 3. INTERACTIVE 4-TRACK LEARNING PATHWAY === */}
        <section id="learning-pathway" className="space-y-8 pt-6 border-t border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00D8FF] mb-2">
              02. Interactive Learning Pathway
            </p>
            <h2 className="text-3xl font-semibold text-[#EEF2F8]">
              Four practical skill areas built from first principles.
            </h2>
            <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
              Select a learning track to inspect its core topics and a hands-on practical exercise.
            </p>
          </div>

          {/* Pathway Selector */}
          <div
            role="tablist"
            aria-label="Teaching areas"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {TEACHING_AREAS.map((area) => {
              const active = area.id === selectedAreaId;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedAreaId(area.id)}
                  className={`text-left p-5 rounded-2xl border transition-colors ${
                    active
                      ? "bg-[#111827] border-[#00D8FF]/70 text-[#EEF2F8]"
                      : "bg-[#0C1018] border-white/10 text-[#94A3B8] hover:border-white/25 hover:text-[#EEF2F8]"
                  }`}
                >
                  <span className="font-mono text-xs text-[#00D8FF] tabular-nums">
                    Track {area.index}
                  </span>
                  <h3 className="text-base font-semibold text-[#EEF2F8] mt-1">
                    {area.name}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 line-clamp-2">
                    {area.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Track Curriculum & Practical Exercise */}
          <div
            role="tabpanel"
            aria-label={activeArea.name}
            className="rounded-2xl border border-white/12 bg-[#0C1018] p-6 md:p-8 space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs text-[#00D8FF]">
                  Track {activeArea.index} · {activeArea.topics.length} Core Topics
                </p>
                <h3 className="text-2xl font-semibold text-[#EEF2F8]">
                  {activeArea.name}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeArea.summary}
                </p>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-[#64748B] mb-3">
                  Curriculum Topics Covered
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeArea.topics.map((topic, idx) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 p-3.5 rounded-xl border border-white/10 bg-[#090D15]"
                    >
                      <span className="font-mono text-xs text-[#00D8FF] tabular-nums pt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-[#EEF2F8]">{topic}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Expandable Practical Training Exercise */}
            <div className="pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => setExerciseOpen((prev) => !prev)}
                aria-expanded={exerciseOpen}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-[#00D8FF] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs text-[#00D8FF]">
                      Practical Training Exercise
                    </p>
                    <p className="text-base font-medium text-[#EEF2F8]">
                      {activeArea.practicalExercise.title}
                    </p>
                  </div>
                </div>
                {exerciseOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                )}
              </button>

              {exerciseOpen && (
                <div className="mt-4 pl-7 space-y-3">
                  <p className="text-sm text-[#CBD5E1]">
                    <span className="font-medium text-[#EEF2F8]">Goal:</span>{" "}
                    {activeArea.practicalExercise.goal}
                  </p>
                  <ol className="space-y-2">
                    {activeArea.practicalExercise.steps.map((step, idx) => (
                      <li key={step} className="flex gap-3 text-sm text-[#94A3B8]">
                        <span className="font-mono text-xs text-[#64748B] tabular-nums pt-0.5">
                          {idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* === 4. PRINCIPLES VS. TOOL OPERATION === */}
        <section className="space-y-8 pt-6 border-t border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#00D8FF] mb-2">
              03. Why Principles Outlast Tools
            </p>
            <h2 className="text-3xl font-semibold text-[#EEF2F8]">
              Learn the reasoning behind every tool.
            </h2>
            <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
              Platforms and interfaces change every year. When beginners learn why a structure works, they can adapt confidently to any new software or business challenge.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0C1018] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/10 font-mono text-xs text-[#64748B]">
              <div className="col-span-3">Focus Area</div>
              <div className="col-span-4">Tool-Only Memorization</div>
              <div className="col-span-5 text-[#00D8FF]">CSH Principle-First Thinking</div>
            </div>
            <div className="divide-y divide-white/10">
              {LEARNING_PHILOSOPHY.principlesComparison.map((row) => (
                <div
                  key={row.aspect}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5"
                >
                  <div className="md:col-span-3 text-sm font-semibold text-[#EEF2F8]">
                    {row.aspect}
                  </div>
                  <div className="md:col-span-4 text-sm text-[#94A3B8]">
                    {row.surfaceLearning}
                  </div>
                  <div className="md:col-span-5 text-sm text-[#EEF2F8]">
                    {row.principleFirst}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === 5. TRAINING PROJECTS & WORKSHOPS HUB === */}
        <section className="space-y-8 pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#00D8FF] mb-2">
                04. Workshops &amp; Educational Materials
              </p>
              <h2 className="text-3xl font-semibold text-[#EEF2F8]">
                Space for guided sessions and practical learning.
              </h2>
              <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
                Structured workshop tracks designed for individuals, founders, and beginner teams looking for clarity rather than overwhelming jargon.
              </p>
            </div>
            <Link
              to="/contact?type=Teaching%20%2F%20Workshop%20Inquiry"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#EEF2F8] text-[#06080D] hover:bg-[#00D8FF] transition-colors whitespace-nowrap shrink-0"
            >
              Request a Workshop or Session
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FUTURE_WORKSHOP_TRACKS.map((track) => (
              <article
                key={track.title}
                className="rounded-2xl border border-white/10 bg-[#0C1018] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#00D8FF]">{track.format}</p>
                  <h3 className="text-lg font-semibold text-[#EEF2F8] mt-2">
                    {track.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3">
                    {track.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    to="/contact?type=Teaching%20%2F%20Workshop%20Inquiry"
                    className="text-xs font-medium text-[#EEF2F8] hover:text-[#00D8FF] transition-colors"
                  >
                    Inquire about this track &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
