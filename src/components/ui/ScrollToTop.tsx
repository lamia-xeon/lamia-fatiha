"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

// A rounded square that starts at the top centre and runs clockwise.
const outline = "M24 1.5H40.5a6 6 0 0 1 6 6V40.5a6 6 0 0 1-6 6H7.5a6 6 0 0 1-6-6V7.5a6 6 0 0 1 6-6Z";

/** Appears after the first screen. Its outline draws itself as the page is read. */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.7));

  const goUp = () => {
    window.scrollTo({ top: 0 });
    // The button is about to disappear, so hand keyboard focus back to the page.
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={goUp}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -48 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-30 size-12 cursor-pointer rounded-lg bg-surface text-accent sm:bottom-8 sm:right-8"
        >
          <svg viewBox="0 0 48 48" fill="none" aria-hidden className="absolute inset-0 size-full">
            <path d={outline} stroke="var(--line)" strokeWidth="1.5" />
            <motion.path d={outline} stroke="currentColor" strokeWidth="2.5" style={{ pathLength: scrollYProgress }} />
          </svg>
          {/* Two arrows: on hover the first flies out and the second follows it in. */}
          <span aria-hidden className="absolute inset-3 overflow-hidden">
            <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-9 group-focus-visible:-translate-y-9">
              <ArrowUp className="mb-3 size-6" />
              <ArrowUp className="mb-3 size-6" />
            </span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
