"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";

// The line fills down to this height of the screen, and each dot fills as it passes it.
const line = "60%";

export function TimelineRail({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${line}`, `end ${line}`] });

  return (
    <div ref={ref} aria-hidden className={`absolute w-0.5 -translate-x-1/2 bg-line ${className}`}>
      <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-full origin-top bg-accent" />
    </div>
  );
}

export function TimelineDot({ current = false, className = "" }: { current?: boolean; className?: string }) {
  return (
    <span aria-hidden className={`absolute grid size-4 -translate-x-1/2 place-items-center rounded-full border-2 border-accent bg-bg ${className}`}>
      {current && <span className="absolute size-4 animate-ping rounded-full bg-accent opacity-30 [animation-duration:2.4s]" />}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -40% 0px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="size-2 rounded-full bg-accent"
      />
    </span>
  );
}
