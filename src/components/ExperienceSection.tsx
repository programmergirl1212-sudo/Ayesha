import { Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-blue-100/90 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Career
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Experience
          </h2>
        </Reveal>

        <div className="mt-10 space-y-6">
          {portfolioData.experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.period}`} delayMs={index * 80}>
              <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-500/40">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.company} &middot; {item.location}
                      </p>
                    </div>
                  </div>

                  <span className="w-fit rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 font-mono text-xs text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-blue-100/70 pt-4 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 transition-transform duration-200 group-hover:scale-125" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
