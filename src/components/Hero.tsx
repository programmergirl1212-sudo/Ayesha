import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { profile, socials } = portfolioData;

  return (
    <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{profile.availability}</span>
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
          {profile.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Hi, I&apos;m{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            {profile.name}
          </span>
          , a {profile.role}. {profile.bio}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <MapPin className="h-4 w-4 text-indigo-500" />
          <span>{profile.location}</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            View Selected Work
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Get in Touch
          </Link>
          <div className="flex items-center gap-2 sm:ml-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 border-t border-zinc-200/80 pt-8 dark:border-zinc-800/80 sm:grid-cols-3 sm:gap-8">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
