import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { profile, socials } = portfolioData;

  return (
    <section className="relative overflow-hidden border-b border-blue-100/90 bg-gradient-to-b from-blue-50/70 via-white to-white dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_45%,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/20"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1 text-xs font-medium text-blue-700 shadow-sm shadow-blue-500/5 transition-transform duration-300 hover:scale-[1.02] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
          <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          <span>{profile.availability}</span>
        </div>

        <h1 className="animate-fade-up mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 [animation-delay:80ms] dark:text-slate-50 sm:text-5xl lg:text-6xl">
          {profile.headline}
        </h1>

        <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-slate-600 [animation-delay:150ms] dark:text-slate-400 sm:text-lg">
          Hi, I&apos;m{" "}
          <span className="font-semibold text-blue-700 dark:text-blue-300">
            {profile.name}
          </span>
          , a {profile.role}. {profile.bio}
        </p>

        <div className="animate-fade-up mt-4 flex items-center gap-2 text-sm text-slate-500 [animation-delay:210ms] dark:text-slate-400">
          <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>{profile.location}</span>
        </div>

        <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:270ms]">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:translate-y-0 active:scale-[0.98]"
          >
            View Selected Work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-sm shadow-blue-950/5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/70 hover:shadow-md active:translate-y-0 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:bg-slate-800"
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
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-300"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <dl className="animate-fade-up mt-14 grid grid-cols-2 gap-4 border-t border-blue-100 pt-8 [animation-delay:340ms] dark:border-slate-800/80 sm:grid-cols-3 sm:gap-8">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-2 -m-2 transition-colors duration-300 hover:bg-blue-50/50 dark:hover:bg-slate-900/50"
            >
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-blue-700 dark:text-blue-400 sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
