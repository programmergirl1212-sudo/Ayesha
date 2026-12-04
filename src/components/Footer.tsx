import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-blue-100/90 bg-blue-50/35 transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6">
        <p>
          &copy; {currentYear} {portfolioData.profile.name}. Built with Next.js
          &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          {portfolioData.socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-all duration-200 hover:-translate-y-0.5 hover:text-blue-600 dark:hover:text-blue-400"
            >
              {social.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
