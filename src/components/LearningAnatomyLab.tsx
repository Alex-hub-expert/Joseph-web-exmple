import { useState } from "react";
import { WEBSITE_ANATOMY_LAYERS } from "../data/learning";

export default function LearningAnatomyLab() {
  const [selectedId, setSelectedId] = useState<string>(WEBSITE_ANATOMY_LAYERS[0].id);
  const activeLayer =
    WEBSITE_ANATOMY_LAYERS.find((l) => l.id === selectedId) ?? WEBSITE_ANATOMY_LAYERS[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0C1018] p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="font-mono text-xs text-[#00D8FF]">
            Interactive Systems Explorer · First Principles
          </p>
          <h3 className="text-2xl font-semibold text-[#EEF2F8] mt-1">
            Anatomy of a Modern Website
          </h3>
        </div>
        <p className="text-xs text-[#94A3B8] max-w-sm">
          Select any architectural stratum below to see how infrastructure, semantics, and business logic connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
        {/* Stacked Isometric / Architectural Layer Selector */}
        <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Website architecture layers">
          {WEBSITE_ANATOMY_LAYERS.map((layer) => {
            const active = layer.id === selectedId;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(layer.id)}
                className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                  active
                    ? "bg-[#111827] border-[#00D8FF]/70 text-[#EEF2F8] translate-x-1"
                    : "bg-[#090D15] border-white/10 text-[#94A3B8] hover:border-white/25 hover:text-[#EEF2F8]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active ? "text-[#00D8FF]" : "text-[#64748B]"
                    }`}
                  >
                    {layer.layerNumber}
                  </span>
                  <span className="text-sm font-medium truncate">{layer.name}</span>
                </div>
                <span className="font-mono text-[11px] text-[#64748B] shrink-0">
                  {active ? "Active" : "Inspect"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Layer Deep-Dive Panel */}
        <div
          role="tabpanel"
          aria-label={activeLayer.name}
          className="lg:col-span-7 rounded-xl border border-white/10 bg-[#090D15] p-6 space-y-5"
        >
          <div>
            <p className="font-mono text-xs text-[#94A3B8]">
              Layer {activeLayer.layerNumber} · Analogy: {activeLayer.analogy}
            </p>
            <h4 className="text-xl font-semibold text-[#EEF2F8] mt-1.5">
              {activeLayer.name}
            </h4>
          </div>

          <p className="text-sm md:text-base text-[#CBD5E1] leading-relaxed">
            {activeLayer.explanation}
          </p>

          <div className="pt-4 border-t border-white/10">
            <p className="font-mono text-xs text-[#00D8FF] mb-2">
              Why Understanding This Matters
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {activeLayer.whyItMatters}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10">
            <p className="font-mono text-xs text-[#64748B] mb-2">Core Concepts Covered</p>
            <p className="text-sm text-[#EEF2F8]">
              {activeLayer.keyConcepts.join("  ·  ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
