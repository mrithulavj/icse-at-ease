"use client";

import { Moon, Sun } from "lucide-react";

export const THEME_KEY = "icse-at-ease:theme";

export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {}
  };
  return (
    <button type="button" onClick={toggle} className="grid size-9 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-ink" aria-label="Switch between light and dark mode" title="Light / dark mode">
      <Moon size={18} className="dark:hidden" aria-hidden />
      <Sun size={18} className="hidden dark:block" aria-hidden />
    </button>
  );
}
