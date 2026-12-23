"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";

export default function ExperienceTimeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  return (
    <div ref={ref} className="relative pl-8">
      <span aria-hidden className="absolute bottom-0 left-1.5 top-0 w-px bg-line" />
      <motion.span aria-hidden className="absolute bottom-0 left-1.5 top-0 w-0.5 origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
      {children}
    </div>
  );
}
