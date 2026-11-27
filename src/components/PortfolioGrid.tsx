"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, type Project, type ProjectCategory } from "@/data/portfolio";
import { ProjectArt } from "./ProjectArt";

type Filter = "All" | ProjectCategory;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-white/15">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-white/[0.06]">
        <ProjectArt project={project} />
        {project.isSample && (
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-mist-200 backdrop-blur">
            Sample concept
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-azure-300">{project.category}</p>
        <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-mist-400">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Deliverables">
          {project.deliverables.map((d) => (
            <li key={d} className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist-300">
              {d}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...projectCategories];
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  );

  return (
    <div>
      <div role="group" aria-label="Filter projects by service" className="flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
              filter === f
                ? "border-transparent bg-white text-ink-950"
                : "border-white/10 text-mist-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug} className="animate-fade-up">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 text-center text-sm leading-relaxed text-mist-400">
        The projects shown are <strong className="text-mist-200">illustrative sample concepts</strong> that demonstrate the
        type of work we deliver. They do not represent real clients or completed client engagements.{" "}
        <Link href="/contact" className="inline-flex items-center gap-1 font-semibold text-white hover:text-azure-300">
          Discuss your project <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
