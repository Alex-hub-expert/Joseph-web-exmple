import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "../data/projects";
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  filterProjects,
} from "../lib/universe";
import ResilientImage from "../components/ResilientImage";
import ProjectVisualDiagram from "../components/ProjectVisualDiagram";

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get("category") as PortfolioCategory | null;
  const validInitial =
    initialParam && PORTFOLIO_CATEGORIES.includes(initialParam) ? initialParam : "All";

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(validInitial);

  useEffect(() => {
    const param = searchParams.get("category") as PortfolioCategory | null;
    if (param && PORTFOLIO_CATEGORIES.includes(param)) {
      setActiveCategory(param);
    } else if (!param) {
      setActiveCategory("All");
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: PortfolioCategory) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered = filterProjects(PORTFOLIO_PROJECTS, activeCategory);

  return (
    <main className="py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#00D8FF] mb-3">
            Selected Work &amp; Explorations
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#EEF2F8]">
            Ideas made tangible.
          </h1>
          <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
            Every entry below is an original demonstration build or concept exploration—created to illustrate Calistus Smart Hub&apos;s approach across commerce, architecture, storytelling, strategy, and education without fabricated client metrics.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="mt-10 pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#00D8FF] text-[#06080D]"
                      : "bg-[#0C1018] text-[#CBD5E1] border border-white/10 hover:border-white/25 hover:text-[#EEF2F8]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
            Showing {filtered.length} of {PORTFOLIO_PROJECTS.length} entries
          </p>
        </div>

        {/* Project Grid */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-white/10 bg-[#0C1018] mt-10">
            <p className="text-base text-[#EEF2F8]">
              No projects currently listed under {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => handleSelectCategory("All")}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-medium bg-[#00D8FF] text-[#06080D]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="group rounded-2xl border border-white/10 bg-[#0C1018] overflow-hidden hover:border-[#00D8FF]/50 transition-colors flex flex-col"
              >
                <Link to={`/work/${project.slug}`} className="block aspect-4/3 overflow-hidden">
                  {project.heroImage ? (
                    <ResilientImage
                      src={project.heroImage}
                      alt={project.heroImageAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.category}
                      className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <ProjectVisualDiagram
                      scheme={project.visualScheme}
                      diagramType={project.gallery[0]?.diagramType ?? "layers"}
                      title={project.title}
                    />
                  )}
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono tabular-nums">
                      <span className="text-[#00D8FF]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.classification}</span>
                    </div>

                    <h2 className="text-xl font-semibold text-[#EEF2F8] mt-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="hover:text-[#00D8FF] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed mt-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#64748B] truncate">
                      {project.tags.join(" · ")}
                    </span>
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#EEF2F8] group-hover:text-[#00D8FF] whitespace-nowrap shrink-0"
                    >
                      Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
