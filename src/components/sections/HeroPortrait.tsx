"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SiExpo, SiKotlin, SiReact, SiTypescript } from "react-icons/si";
import Tilt from "@/components/ui/Tilt";

const photo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/profile/lamia-fatiha.jpg`;

// Badges sit on the edges and lower half so they never cover the face.
const badges = [
  { label: "React Native", Icon: SiReact, position: "-left-3 top-[12%] sm:-left-10", depth: 80 },
  { label: "TypeScript", Icon: SiTypescript, position: "-right-3 top-[54%] sm:-right-8", depth: 100 },
  { label: "Expo", Icon: SiExpo, position: "-left-2 bottom-[14%] sm:-left-8", depth: 60 },
  { label: "Kotlin", Icon: SiKotlin, position: "right-6 -bottom-4", depth: 90 },
];

export default function HeroPortrait({ name }: { name: string }) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, scale: 0.9, rotateY: -18, transformPerspective: 1200 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-md"
    >
      <Tilt max={10}>
        <div aria-hidden className="absolute inset-0 rounded-lg bg-accent/15 [transform:translate3d(12px,12px,-40px)]" />
        <Image src={photo} alt={`Portrait of ${name}`} width={864} height={915} preload sizes="(min-width: 1024px) 448px, 80vw" className="relative h-auto w-full rounded-lg" />
        {badges.map(({ label, Icon, position, depth }, i) => (
          <div key={label} className={`absolute ${position}`} style={{ transform: `translateZ(${depth}px)` }}>
            <div className="glass float flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium sm:text-sm" style={{ animationDelay: `${i * -1.4}s` }}>
              <Icon className="size-4 text-accent" aria-hidden /> {label}
            </div>
          </div>
        ))}
      </Tilt>
    </motion.div>
  );
}
