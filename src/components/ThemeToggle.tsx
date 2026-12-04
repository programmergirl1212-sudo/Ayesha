"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
          : "Toggle color theme"
      }
      className="group inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-white text-slate-700 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:translate-y-0 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-300"
    >
      {mounted && theme === "light" ? (
        <Moon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
      ) : (
        <Sun className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
      )}
    </button>
  );
}
