import { Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Career
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Experience
        </h2>

        <div className="mt-10 space-y-6">
          {portfolioData.experience.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                      {item.company} &middot; {item.location}
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-zinc-200/70 pt-4 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
