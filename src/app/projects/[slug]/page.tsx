import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Code2, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioData.projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link
        href="/#projects"
        className="animate-fade-up group inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
        Back to all projects
      </Link>

      <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:60ms]">
        <span className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-blue-300">
          {project.category}
        </span>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {project.year}
        </span>
      </div>

      <h1 className="animate-fade-up mt-4 text-3xl font-bold tracking-tight text-slate-900 [animation-delay:120ms] dark:text-slate-50 sm:text-4xl">
        {project.title}
      </h1>
      <p className="animate-fade-up mt-3 text-lg text-slate-600 [animation-delay:170ms] dark:text-slate-400">
        {project.tagline}
      </p>

      <div className="animate-fade-up mt-6 flex flex-wrap gap-3 [animation-delay:220ms]">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25 active:translate-y-0"
          >
            <ExternalLink className="h-4 w-4" />
            Visit Live Site
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 active:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Code2 className="h-4 w-4" />
            View Source
          </a>
        )}
      </div>

      <div className="animate-fade-up mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-blue-100 bg-blue-50/40 p-6 transition-all duration-300 [animation-delay:270ms] hover:border-blue-200 hover:shadow-md hover:shadow-blue-600/5 dark:border-slate-800 dark:bg-slate-900/60">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <div className="font-mono text-xl font-bold text-blue-700 dark:text-blue-400 sm:text-2xl">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      <section className="animate-fade-up mt-10 space-y-4 [animation-delay:320ms]">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Overview
        </h2>
        <p className="leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
      </section>

      <section className="animate-fade-up mt-10 space-y-4 [animation-delay:370ms]">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Key Highlights
        </h2>
        <ul className="space-y-3">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-3 text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="animate-fade-up mt-10 space-y-4 [animation-delay:420ms]">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Technologies Used
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-blue-100 bg-blue-50/50 px-3 py-1.5 text-sm font-medium text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}
