import { useState } from "react";

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  objectPosition?: string;
}

export default function ResilientImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  fallbackSubtitle,
  objectPosition = "center",
}: ResilientImageProps) {
  const [failed, setFailed] = useState(!src);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col justify-end overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B101B] to-[#06080D] p-6 border border-white/10 ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 320 200"
          className="absolute inset-0 w-full h-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="csh-fallback-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00D8FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#2E6BFF" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <circle cx="240" cy="60" r="78" fill="none" stroke="url(#csh-fallback-grad)" strokeWidth="1" />
          <circle cx="240" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="24" y1="160" x2="296" y2="160" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </svg>
        <div className="relative z-10">
          {fallbackSubtitle && (
            <p className="font-mono text-[11px] text-[#00D8FF] mb-1">{fallbackSubtitle}</p>
          )}
          <p className="font-display text-base font-medium text-[#EEF2F8]">{fallbackTitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0C1018] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#06080D]"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
