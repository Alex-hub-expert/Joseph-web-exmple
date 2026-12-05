import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BRAND_PROFILE } from "../data/brand";

interface PublicConfig {
  publicEmail: string | null;
  publicLocation: string | null;
}

export default function Footer() {
  const [config, setConfig] = useState<PublicConfig>({
    publicEmail: null,
    publicLocation: null,
  });

  useEffect(() => {
    let active = true;
    fetch("/api/config")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setConfig({
            publicEmail: data.publicEmail ?? null,
            publicLocation: data.publicLocation ?? null,
          });
        }
      })
      .catch(() => {
        // Silent optional config read
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="border-t border-white/10 bg-[#06080D]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold text-[#EEF2F8]">
              {BRAND_PROFILE.name}
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed mt-3 max-w-md">
              {BRAND_PROFILE.positioningHeadline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="font-mono text-xs text-[#64748B]">Navigation</p>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/" className="hover:text-[#00D8FF] transition-colors">
                  Digital Universe
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[#00D8FF] transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/learning" className="hover:text-[#00D8FF] transition-colors">
                  Learning &amp; Teaching
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#00D8FF] transition-colors">
                  About Calistus
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#00D8FF] transition-colors">
                  Start a Conversation
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="font-mono text-xs text-[#64748B]">Core Focus</p>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              E-commerce Storefronts · Interactive Web Architecture · Creative Direction · Business Strategy · Practical Tech Education
            </p>
            {(config.publicEmail || config.publicLocation) && (
              <div className="pt-2 text-sm text-[#94A3B8] space-y-1">
                {config.publicEmail && (
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${config.publicEmail}`}
                      className="text-[#EEF2F8] hover:text-[#00D8FF] underline underline-offset-4"
                    >
                      {config.publicEmail}
                    </a>
                  </p>
                )}
                {config.publicLocation && <p>Location: {config.publicLocation}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>&copy; {new Date().getFullYear()} Calistus Smart Hub. All rights reserved.</p>
          <p className="font-mono">Personal Creative Portfolio · E-commerce &amp; Digital Craft</p>
        </div>
      </div>
    </footer>
  );
}
