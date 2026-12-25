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
  const [scrolling, setScrolling] = useState(false);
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

  // Out of the way while the page moves, back shortly after it stops.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 2) setScrolling(y > 40);
      lastY = y;
      clearTimeout(timer);
      timer = setTimeout(() => setScrolling(false), 250);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = onHome ? active : pathname.startsWith("/projects") ? "projects" : "";
  const hidden = scrolling && !open;

  return (
    <header
      className={`pointer-events-none sticky top-0 z-40 px-3 pt-2 transition duration-300 ease-out has-focus-visible:translate-y-0 has-focus-visible:opacity-100 sm:px-5 ${hidden ? "-translate-y-full opacity-0" : ""}`}
    >
      <div className={`mx-auto max-w-6xl rounded-lg border border-line/70 bg-surface/90 backdrop-blur-md ${hidden ? "" : "pointer-events-auto"}`}>
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-4 pl-4 pr-2 sm:pl-5 xl:pl-8">
          <Link href="/#home" className="font-display text-lg font-bold tracking-tight">
            {profile.name}
            <span aria-hidden className="text-accent">.</span>
          </Link>
          <ul className="hidden items-center gap-6 lg:flex">
            {navItems.filter((item) => item.id !== "contact").map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={current === item.id ? "true" : undefined}
                  className="relative block py-2 text-sm text-muted transition-colors hover:text-ink aria-[current]:font-medium aria-[current]:text-ink"
                >
                  {item.label}
                  {current === item.id && <motion.span layoutId="nav-line" className="absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-accent" />}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#contact"
              aria-current={current === "contact" ? "true" : undefined}
              className="hidden h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-on-accent transition hover:opacity-85 lg:inline-flex"
            >
              Contact
            </Link>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" className="grid size-10 cursor-pointer place-items-center rounded-md transition hover:bg-soft lg:hidden">
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>
        {open && (
          <ul id="mobile-menu" className="grid max-h-[calc(100dvh-6rem)] grid-cols-2 gap-1 overflow-y-auto border-t border-line/70 p-2 lg:hidden">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={current === item.id ? "true" : undefined}
                  className="block rounded-md px-3 py-3 font-medium text-muted transition hover:bg-soft aria-[current]:bg-soft aria-[current]:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
