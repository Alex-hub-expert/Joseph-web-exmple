import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Universe" },
  { to: "/work", label: "Work" },
  { to: "/learning", label: "Learning" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (to: string) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#06080D]/92">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-[#EEF2F8] hover:text-[#00D8FF] transition-colors whitespace-nowrap shrink-0"
        >
          Calistus Smart Hub
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "text-[#EEF2F8]"
                    : "text-[#94A3B8] hover:text-[#EEF2F8]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#00D8FF]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] transition-colors whitespace-nowrap shrink-0"
          >
            Start a Conversation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-[#EEF2F8] hover:border-[#00D8FF]/60 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0C1018] px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`block px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#111827] text-[#00D8FF]"
                    : "text-[#CBD5E1] hover:bg-white/5 hover:text-[#EEF2F8]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              to="/contact"
              className="block w-full text-center px-4 py-3 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D]"
            >
              Start a Conversation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
