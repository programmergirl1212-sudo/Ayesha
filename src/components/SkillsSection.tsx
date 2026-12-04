import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-blue-100/90 bg-blue-50/35 py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Technical Stack
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Core technologies and practices I reach for to ship reliable,
            accessible products.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {portfolioData.skills.map((group, index) => (
            <Reveal key={group.category} delayMs={index * 90}>
              <div className="h-full rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-500/40">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-blue-100 bg-blue-50/50 px-3 py-1.5 text-sm font-medium text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:bg-blue-500/20 dark:hover:text-blue-200"
                    >
                      {skill}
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
