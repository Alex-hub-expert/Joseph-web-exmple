import { useState, type FormEvent } from "react";
import { ArrowRight, BrainCircuit, Loader2 } from "lucide-react";

interface StrategyResult {
  coreDiagnosis: string;
  recommendedArchitecture: string;
  commercialOpportunities: string[];
  firstThreeSteps: string[];
  recommendedCshDimension: string;
}

const PRESET_SCENARIOS = [
  {
    label: "Shopify Conversion Redesign",
    focus: "E-commerce & Storefront Conversion",
    prompt:
      "We run an independent skincare brand with good Instagram traffic, but visitors browse the homepage and drop off before adding products to their cart.",
  },
  {
    label: "Service Business Positioning",
    focus: "Business Websites & Digital Positioning",
    prompt:
      "I run a B2B consulting practice and our current site looks like a generic template that fails to explain our actual process or attract qualified inquiries.",
  },
  {
    label: "Beginner Web Curriculum Path",
    focus: "Practical Technology Education",
    prompt:
      "I want to learn how domains, hosting, website layout structure, and online store setup connect before building my own business site.",
  },
];

export default function StrategyStudioPanel() {
  const [focusArea, setFocusArea] = useState("E-commerce & Storefront Conversion");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [requiresPaidKey, setRequiresPaidKey] = useState(false);
  const [result, setResult] = useState<StrategyResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setRequiresPaidKey(false);

    if (prompt.trim().length < 15) {
      setErrorMsg("Please describe your challenge or business context in at least 15 characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/strategize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, focusArea }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setRequiresPaidKey(Boolean(data.requiresPaidKey));
        setErrorMsg(
          data.message || "Unable to complete strategic analysis right now."
        );
        setResult(null);
      } else {
        setResult(data.strategy as StrategyResult);
      }
    } catch {
      setErrorMsg("Network error while reaching the strategic architecture endpoint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/12 bg-[#0C1018] p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#00D8FF]">
            <BrainCircuit className="w-4 h-4" aria-hidden="true" />
            <span>Deep-Reasoning Discovery Studio · High Thinking</span>
          </div>
          <h3 className="text-2xl font-semibold text-[#EEF2F8] mt-1.5">
            Test How CSH Thinks Through a Complex Problem
          </h3>
        </div>
        <p className="text-xs text-[#94A3B8] max-w-sm">
          Describe an e-commerce bottleneck, positioning question, or digital architecture goal to generate a structured commercial &amp; technical diagnosis.
        </p>
      </div>

      {/* Quick Scenario Presets */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-[#64748B] mr-1">Example prompts:</span>
        {PRESET_SCENARIOS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setFocusArea(preset.focus);
              setPrompt(preset.prompt);
              setErrorMsg(null);
            }}
            className="px-3 py-1.5 rounded-lg text-xs text-[#CBD5E1] bg-[#111827] border border-white/10 hover:border-[#00D8FF]/50 hover:text-[#EEF2F8] transition-colors whitespace-nowrap"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label htmlFor="strategy-focus" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
              Primary Dimension
            </label>
            <select
              id="strategy-focus"
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#090D15] px-3.5 py-2.5 text-sm text-[#EEF2F8] focus:border-[#00D8FF]"
            >
              <option value="E-commerce & Storefront Conversion">E-commerce &amp; Storefront Conversion</option>
              <option value="Business Websites & Digital Positioning">Business Websites &amp; Digital Positioning</option>
              <option value="Brand Storytelling & Launch Campaigns">Brand Storytelling &amp; Launch Campaigns</option>
              <option value="Practical Technology Education">Practical Technology Education</option>
              <option value="3D & Interactive Web Innovation">3D &amp; Interactive Web Innovation</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="strategy-prompt" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
              Business Challenge or Architecture Question
            </label>
            <textarea
              id="strategy-prompt"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Explain what your business offers, where visitors hesitate, or what digital system you want to architect..."
              className="w-full rounded-xl border border-white/15 bg-[#090D15] px-3.5 py-2.5 text-sm text-[#EEF2F8] placeholder:text-[#64748B] focus:border-[#00D8FF]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[#64748B]">
            Powered server-side by gemini-4-carbon (ThinkingLevel.HIGH)
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Analyzing Architecture...
              </>
            ) : (
              <>
                Generate Strategic Brief
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>

      {errorMsg && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100"
        >
          <p className="font-medium">Strategic Engine Notice</p>
          <p className="mt-1 text-xs text-amber-100/90 leading-relaxed">{errorMsg}</p>
          {requiresPaidKey && (
            <p className="mt-2 font-mono text-[11px] text-amber-200">
              Action: Open Settings &gt; Secrets to select a billing-enabled Gemini API key for gemini-4-carbon.
            </p>
          )}
        </div>
      )}

      {result && (
        <div className="mt-6 pt-6 border-t border-white/10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-[#00D8FF]">
              Recommended CSH Dimension: {result.recommendedCshDimension}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#64748B]">Core Diagnosis</p>
              <p className="text-sm text-[#EEF2F8] leading-relaxed">{result.coreDiagnosis}</p>
            </div>
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#64748B]">Recommended Architecture</p>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">{result.recommendedArchitecture}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div>
              <p className="font-mono text-xs text-[#64748B] mb-2">Commercial Opportunities</p>
              <ul className="space-y-2 text-sm text-[#CBD5E1]">
                {result.commercialOpportunities.map((item) => (
                  <li key={item} className="pl-3 border-l border-[#00D8FF]/40">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs text-[#64748B] mb-2">First Three Execution Steps</p>
              <ol className="space-y-2 text-sm text-[#EEF2F8]">
                {result.firstThreeSteps.map((step, i) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#00D8FF] tabular-nums pt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
