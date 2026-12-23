"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const layers = [
  { file: "App.tsx", note: "React Native · Expo", offset: "ml-0" },
  { file: "queries.graphql", note: "Apollo Client", offset: "ml-8" },
  { file: "release.aab", note: "Google Play", offset: "ml-16" },
];

export default function HeroVisual() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]));
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]));

  return (
    <div
      aria-hidden
      className="hidden [perspective:900px] lg:block"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left) / box.width - 0.5);
        y.set((e.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <motion.div style={{ rotateX, rotateY }} className="space-y-4 py-8 pr-16">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.file}
            data-reveal
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.15 }}
            className={`rounded-2xl border border-line bg-surface p-5 font-mono text-sm shadow-xl ${layer.offset}`}
          >
            <p className="text-accent">{layer.file}</p>
            <p className="mt-6 text-muted">{layer.note}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
