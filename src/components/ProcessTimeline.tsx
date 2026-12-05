import { useState } from "react";
import { PROCESS_STEPS } from "../data/brand";

export default function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left Interactive Spatial Step Selector */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-2">
        {PROCESS_STEPS.map((step, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-current={active ? "step" : undefined}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-colors flex items-center justify-between gap-4 ${
                active
                  ? "bg-[#111827] border-[#00D8FF]/60 text-[#EEF2F8]"
                  : "bg-[#0C1018] border-white/10 text-[#94A3B8] hover:border-white/25 hover:text-[#EEF2F8]"
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? "text-[#00D8FF]" : "text-[#64748B]"
                  }`}
                >
                  {step.stepNumber}
                </span>
                <span className="font-display text-base font-medium truncate">
                  {step.title}
                </span>
              </div>
              <span
                className={`font-mono text-[11px] whitespace-nowrap shrink-0 ${
                  active ? "text-[#00D8FF]" : "text-[#64748B]"
                }`}
              >
                {active ? "Selected" : "Inspect"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Spatial Stage & Step Insight */}
      <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0C1018] p-7 md:p-9 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <p className="font-mono text-xs text-[#00D8FF] tabular-nums">
                Phase {current.stepNumber} of 06
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-[#EEF2F8] mt-1">
                {current.title}
              </h3>
            </div>

            {/* Orbital Phase Visual Gauge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 88 88"
              className="w-16 h-16 shrink-0"
            >
              <circle
                cx="44"
                cy="44"
                r="36"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <circle
                cx="44"
                cy="44"
                r="36"
                fill="none"
                stroke="#00D8FF"
                strokeWidth="2.5"
                strokeDasharray={`${((activeIndex + 1) / PROCESS_STEPS.length) * 226.2} 226.2`}
                transform="rotate(-90 44 44)"
              />
              <text
                x="44"
                y="48"
                textAnchor="middle"
                fill="#EEF2F8"
                fontSize="14"
                fontFamily="JetBrains Mono, monospace"
              >
                {current.stepNumber}
              </text>
            </svg>
          </div>

          <p className="text-base text-[#CBD5E1] leading-relaxed mt-6">
            {current.summary}
          </p>

          <div className="mt-7">
            <p className="font-mono text-xs text-[#64748B] mb-3">
              Key Questions Answered
            </p>
            <ul className="space-y-2.5">
              {current.keyQuestions.map((question) => (
                <li
                  key={question}
                  className="text-sm text-[#EEF2F8] pl-4 border-l border-white/20"
                >
                  {question}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] text-[#64748B]">Primary Outcome</p>
            <p className="text-sm font-medium text-[#EEF2F8] mt-0.5">
              {current.outputFocus}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/15 text-[#CBD5E1] disabled:opacity-35 hover:border-white/35 transition-colors"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex === PROCESS_STEPS.length - 1}
              onClick={() =>
                setActiveIndex((i) => Math.min(PROCESS_STEPS.length - 1, i + 1))
              }
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1E293B] text-[#EEF2F8] disabled:opacity-35 hover:bg-[#334155] transition-colors"
            >
              Next Phase
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
