import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6">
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
              className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {social.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
