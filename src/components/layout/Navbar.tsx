"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { navItems, profile } from "@/data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    // The active section is the last one whose top has passed a third of the screen.
    function update() {
      const line = window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      let current = "home";
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && (atEnd || el.getBoundingClientRect().top <= line)) current = id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = onHome ? active : pathname.startsWith("/projects") ? "projects" : "";
  const links = (pill: string) =>
    navItems.map((item) => (
      <li key={item.id}>
        <Link
          href={`/#${item.id}`}
          onClick={() => setOpen(false)}
          aria-current={current === item.id ? "true" : undefined}
          className="relative block rounded-md px-3 py-2 text-sm text-muted transition hover:text-ink aria-[current]:text-accent"
        >
          {current === item.id && <motion.span layoutId={pill} className="absolute inset-0 rounded-md bg-accent/15" />}
          <span className="relative">{item.label}</span>
        </Link>
      </li>
    ));

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Main" className="flex h-16 items-center justify-between">
          <Link href="/#home" className="font-display text-xl font-bold tracking-tight">{profile.name}</Link>
          <ul className="hidden lg:flex">{links("pill-desktop")}</ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" className="grid size-10 cursor-pointer place-items-center rounded-md bg-soft lg:hidden">
              {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </nav>
        {open && (
          <ul id="mobile-menu" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-3 py-3 lg:hidden">{links("pill-mobile")}</ul>
        )}
      </div>
    </header>
  );
}
