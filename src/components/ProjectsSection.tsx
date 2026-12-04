"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { portfolioData, type ProjectCategory } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "Frontend",
  "Systems",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-blue-100/90 bg-blue-50/35 py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Projects &amp; Case Studies
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
                Production systems, design tooling, and interactive web apps
                focused on performance and clarity.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-blue-100 bg-white/90 p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                      active
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20 dark:bg-blue-500"
                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-300"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <article
                key={project.slug}
                style={{ animationDelay: `${index * 60}ms` }}
                className="animate-fade-up card-image-zoom group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-400/50"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${project.gradient} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-md border border-blue-100 bg-blue-50/70 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-700 transition-colors duration-200 group-hover:border-blue-200 group-hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {project.title}
                      <ArrowUpRight className="h-4 w-4 opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 group-hover:opacity-100 dark:group-hover:text-blue-400" />
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.tagline}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-blue-100/80 bg-blue-50/40 p-3 transition-colors duration-300 group-hover:border-blue-200/80 group-hover:bg-blue-50/70 dark:border-slate-800 dark:bg-slate-950/60 dark:group-hover:border-slate-700">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-blue-100/60 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 transition-colors duration-200 group-hover:border-blue-100 group-hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-blue-100/80 pt-4 dark:border-slate-800">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-all duration-200 hover:translate-x-0.5 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Read case study &rarr;
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live site`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
