interface ProjectVisualDiagramProps {
  scheme: "obsidian-amber" | "cyan-monolith" | "titanium-audio" | "glass-matrix" | "strategy-grid" | "spatial-core";
  diagramType?: "wireframe" | "funnel" | "layers";
  title: string;
}

export default function ProjectVisualDiagram({
  scheme,
  diagramType = "layers",
  title,
}: ProjectVisualDiagramProps) {
  const accent =
    scheme === "obsidian-amber"
      ? "#F59E0B"
      : scheme === "titanium-audio" || scheme === "spatial-core"
      ? "#7C5CFF"
      : scheme === "strategy-grid"
      ? "#2E6BFF"
      : "#00D8FF";

  return (
    <div
      role="img"
      aria-label={`${title} architectural schematic`}
      className="relative w-full h-full min-h-[220px] bg-[#090D15] border border-white/10 rounded-xl overflow-hidden flex items-center justify-center p-6"
    >
      <svg viewBox="0 0 420 240" className="w-full h-full max-h-[240px]">
        <defs>
          <pattern id={`grid-${scheme}-${diagramType}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="420" height="240" fill={`url(#grid-${scheme}-${diagramType})`} />

        {diagramType === "funnel" && (
          <g>
            <rect x="44" y="34" width="332" height="36" rx="6" fill="#0F172A" stroke="rgba(255,255,255,0.14)" />
            <text x="64" y="57" fill="#EEF2F8" fontSize="12" fontFamily="JetBrains Mono, monospace">
              01 · Awareness &amp; Positioning Hook
            </text>
            <rect x="76" y="92" width="268" height="36" rx="6" fill="#111827" stroke={accent} strokeOpacity="0.55" />
            <text x="96" y="115" fill="#EEF2F8" fontSize="12" fontFamily="JetBrains Mono, monospace">
              02 · Guided Value &amp; Product Proof
            </text>
            <rect x="114" y="150" width="192" height="36" rx="6" fill="#0F172A" stroke="rgba(255,255,255,0.18)" />
            <text x="134" y="173" fill={accent} fontSize="12" fontFamily="JetBrains Mono, monospace">
              03 · Checkout / Action
            </text>
          </g>
        )}

        {diagramType === "wireframe" && (
          <g>
            <rect x="40" y="28" width="340" height="26" rx="4" fill="#111827" stroke="rgba(255,255,255,0.14)" />
            <circle cx="58" cy="41" r="4" fill={accent} />
            <rect x="40" y="68" width="195" height="104" rx="6" fill="#0F172A" stroke="rgba(255,255,255,0.14)" />
            <line x1="56" y1="92" x2="180" y2="92" stroke="#EEF2F8" strokeWidth="3" />
            <line x1="56" y1="110" x2="210" y2="110" stroke="#64748B" strokeWidth="2" />
            <rect x="56" y="132" width="84" height="22" rx="4" fill={accent} fillOpacity="0.85" />
            <rect x="249" y="68" width="131" height="104" rx="6" fill="#111827" stroke={accent} strokeOpacity="0.45" />
            <polygon points="314,94 344,120 314,146 284,120" fill="none" stroke={accent} strokeWidth="1.5" />
            <rect x="40" y="184" width="340" height="28" rx="4" fill="#0F172A" stroke="rgba(255,255,255,0.1)" />
          </g>
        )}

        {diagramType === "layers" && (
          <g>
            {[0, 1, 2, 3].map((idx) => {
              const y = 166 - idx * 36;
              return (
                <g key={idx}>
                  <polygon
                    points={`210,${y - 24} 336,${y} 210,${y + 24} 84,${y}`}
                    fill={idx === 3 ? "#131C2E" : "#0C1018"}
                    stroke={idx === 3 ? accent : "rgba(255,255,255,0.18)"}
                    strokeWidth="1.25"
                  />
                </g>
              );
            })}
            <line x1="210" y1="42" x2="210" y2="188" stroke={accent} strokeDasharray="3 3" strokeOpacity="0.7" />
          </g>
        )}
      </svg>
    </div>
  );
}
