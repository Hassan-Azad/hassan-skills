"use client";
import { Moon, Sun } from "lucide-react";

/**
 * Light is the default; the choice is remembered in localStorage.
 * The icon is chosen by CSS (dark: variants), so it is correct before JavaScript loads.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark theme"
      title="Toggle dark theme"
      className={`group relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-line bg-panel text-mute transition-colors hover:text-fg ${className}`}
    >
      <Sun
        size={16}
        aria-hidden
        className="absolute transition-all duration-300 group-hover:rotate-45 dark:-translate-y-6 dark:rotate-90 dark:opacity-0"
      />
      <Moon
        size={16}
        aria-hidden
        className="absolute translate-y-6 -rotate-90 opacity-0 transition-all duration-300 dark:translate-y-0 dark:rotate-0 dark:opacity-100 dark:group-hover:-rotate-12"
      />
    </button>
  );
}
