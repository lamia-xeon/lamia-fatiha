"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Turns its children towards a mouse pointer and adds a soft highlight that
// follows it. Children can use translateZ to sit above the surface.
export default function Tilt({ children, className = "", max = 7 }: { children: React.ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), spring);
  const gx = useTransform(x, (v) => `${v * 100}%`);
  const gy = useTransform(y, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%)`;

  return (
    <div className={`group/tilt [perspective:1100px] ${className}`}>
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX, rotateY }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - box.left) / box.width);
          y.set((e.clientY - box.top) / box.height);
        }}
        onPointerLeave={() => { x.set(0.5); y.set(0.5); }}
      >
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity group-hover/tilt:opacity-100" style={{ background: glare }} />
      </motion.div>
    </div>
  );
}
