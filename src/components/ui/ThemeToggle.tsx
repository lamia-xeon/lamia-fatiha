"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch colour theme" className="grid size-10 cursor-pointer place-items-center rounded-full border border-line hover:border-accent">
      <Moon className="size-4 dark-hidden" aria-hidden />
      <Sun className="size-4 light-hidden" aria-hidden />
    </button>
  );
}
