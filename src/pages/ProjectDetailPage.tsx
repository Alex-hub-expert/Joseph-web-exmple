import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "../data/projects";
import { getRelatedProjects } from "../lib/universe";
import ResilientImage from "../components/ResilientImage";
import ProjectVisualDiagram from "../components/ProjectVisualDiagram";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PORTFOLIO_PROJECTS[index] : undefined;

  if (!project) {
    return (
      <main className="py-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <p className="font-mono text-xs text-[#00D8FF] mb-2">Case Study Not Found</p>
          <h1 className="text-3xl font-semibold text-[#EEF2F8]">
            This project could not be located.
          </h1>
          <Link
            to="/work"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return to Selected Work
          </Link>
        </div>
      </main>
    );
  }

  const prevProject = index > 0 ? PORTFOLIO_PROJECTS[index - 1] : null;
  const nextProject =
    index < PORTFOLIO_PROJECTS.length - 1 ? PORTFOLIO_PROJECTS[index + 1] : null;
  const related = getRelatedProjects(PORTFOLIO_PROJECTS, project.slug, 2);

  return (
    <main className="py-14 md:py-20">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#00D8FF] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Selected Work
        </Link>

        {/* Case Study Header */}
        <header className="mt-8 pb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8] tabular-nums">
            <span className="text-[#00D8FF]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.classification}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#EEF2F8] mt-3">
            {project.title}
          </h1>

          <p className="mt-4 text-lg text-[#CBD5E1] leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          <p className="mt-4 text-xs font-mono text-[#64748B]">
            Focus Areas: {project.tags.join("  ·  ")}
          </p>
        </header>

        {/* Primary Visual Hero */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-white/12 bg-[#0C1018]">
          {project.heroImage ? (
            <ResilientImage
              src={project.heroImage}
              alt={project.heroImageAlt}
              fallbackTitle={project.title}
              fallbackSubtitle={project.category}
              className="aspect-16/9 w-full"
            />
          ) : (
            <div className="h-[340px]">
              <ProjectVisualDiagram
                scheme={project.visualScheme}
                diagramType={project.gallery[0]?.diagramType ?? "layers"}
                title={project.title}
              />
            </div>
          )}
        </div>

        {/* Structured 8-Part Case Study Content */}
        <div className="mt-14 space-y-12">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">01. Project Overview</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-[#EEF2F8] leading-relaxed">{project.overview}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">02. Business Context</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-[#CBD5E1] leading-relaxed">{project.businessContext}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">03. The Challenge</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-[#CBD5E1] leading-relaxed">{project.challenge}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">04. The Approach</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-[#CBD5E1] leading-relaxed">{project.approach}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">05. Creative Direction</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-[#CBD5E1] leading-relaxed">{project.creativeDirection}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">06. Implementation</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-[#CBD5E1] leading-relaxed">{project.implementation}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs text-[#00D8FF]">07. Final Deliverables</h2>
            </div>
            <div className="md:col-span-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="px-4 py-3 rounded-xl border border-white/10 bg-[#0C1018] text-sm text-[#EEF2F8]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Visual Gallery */}
          <section className="space-y-6">
            <h2 className="font-mono text-xs text-[#00D8FF]">08. Visual Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((item) => (
                <figure
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0C1018] overflow-hidden"
                >
                  <div className="aspect-16/10">
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full h-full"
                      />
                    ) : (
                      <ProjectVisualDiagram
                        scheme={project.visualScheme}
                        diagramType={item.diagramType ?? "layers"}
                        title={item.title}
                      />
                    )}
                  </div>
                  <figcaption className="p-4 border-t border-white/10">
                    <p className="text-sm font-medium text-[#EEF2F8]">{item.title}</p>
                    <p className="text-xs text-[#94A3B8] mt-1">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project sequence navigation"
          className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
        >
          {prevProject ? (
            <Link
              to={`/work/${prevProject.slug}`}
              className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] hover:text-[#00D8FF] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous: {prevProject.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextProject && (
            <Link
              to={`/work/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] hover:text-[#00D8FF] transition-colors"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </nav>

        {/* Related Projects */}
        <section className="mt-16 pt-12 border-t border-white/10">
          <h2 className="text-xl font-semibold text-[#EEF2F8] mb-6">
            Related Explorations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/work/${rel.slug}`}
                className="group p-5 rounded-2xl border border-white/10 bg-[#0C1018] hover:border-[#00D8FF]/50 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-xs text-[#00D8FF]">
                    {rel.category} · {rel.classification}
                  </p>
                  <p className="text-base font-medium text-[#EEF2F8] mt-1">
                    {rel.title}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#94A3B8] group-hover:text-[#00D8FF] shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
