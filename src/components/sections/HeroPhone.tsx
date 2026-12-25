"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Briefcase, Layers, User } from "lucide-react";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";

const photo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/profile/lamia-fatiha.jpg`;

const tabs = [
  { id: "me", label: "Me", Icon: User },
  { id: "stack", label: "Stack", Icon: Layers },
  { id: "journey", label: "Journey", Icon: Briefcase },
] as const;

const stack = [
  { name: "TypeScript", note: "Used at work" },
  { name: "React Native and Expo", note: "Used at work" },
  { name: "GraphQL and Apollo", note: "Used at work" },
  { name: "React.js and Next.js", note: "Frontend" },
  { name: "Node.js and MySQL", note: "Backend" },
  { name: "Kotlin", note: "Learning" },
];

const journey = [
  { when: experience[0].period, what: experience[0].role, where: experience[0].company },
  { when: experience[1].period, what: experience[1].role, where: experience[1].company },
  { when: education[0].period, what: "B.Sc. in CSE", where: "Patuakhali Science and Technology University" },
];

export default function HeroPhone() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("me");
  const reduced = useReducedMotion();
  const turnY = useSpring(useMotionValue(-14), { stiffness: 120, damping: 18 });
  const turnX = useSpring(useMotionValue(4), { stiffness: 120, damping: 18 });

  // The phone turns towards a mouse pointer and returns to its angle when the pointer leaves.
  function follow(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    turnY.set(((e.clientX - box.left) / box.width - 0.5) * 24);
    turnX.set((0.5 - (e.clientY - box.top) / box.height) * 14);
  }
  function rest() {
    turnY.set(-14);
    turnX.set(4);
  }

  return (
    <div onPointerMove={follow} onPointerLeave={rest} className="flex justify-center py-4 [perspective:1200px]">
      <motion.div
        style={reduced ? undefined : { rotateX: turnX, rotateY: turnY }}
        className="w-[18.5rem] rounded-[2.75rem] bg-deep p-3"
      >
        <div className="flex h-[36rem] flex-col overflow-hidden rounded-[2.1rem] bg-surface">
          <div aria-hidden className="mx-auto mt-3 h-5 w-24 shrink-0 rounded-full bg-deep" />

          <div id="phone-screen" role="tabpanel" aria-label={tabs.find((t) => t.id === tab)!.label} className="min-h-0 flex-1 p-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col"
              >
                {tab === "me" && (
                  <>
                    <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
                      <Image src={photo} alt={`Portrait of ${profile.name}`} fill preload sizes="280px" className="object-cover object-top" />
                    </div>
                    <p className="mt-3 font-display text-2xl font-bold">{profile.name}</p>
                    <p className="text-sm text-muted">Software Engineer, Xeon Technology Limited</p>
                    <p className="text-sm text-muted">{profile.location}</p>
                    <Link href="/#contact" className="mt-3 rounded-xl bg-accent py-2.5 text-center text-sm font-semibold text-on-accent">Say hello</Link>
                  </>
                )}
                {tab === "stack" && (
                  <>
                    <p className="font-display text-2xl font-bold">What I use</p>
                    <ul className="mt-3 space-y-2">
                      {stack.map((item) => (
                        <li key={item.name} className="rounded-xl bg-soft px-4 py-2">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-muted">{item.note}</p>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {tab === "journey" && (
                  <>
                    <p className="font-display text-2xl font-bold">So far</p>
                    <ol className="mt-5 space-y-5 border-l-2 border-line pl-4">
                      {journey.map((item) => (
                        <li key={item.what} className="relative">
                          <span aria-hidden className="absolute -left-[1.45rem] top-1 size-3 rounded-full bg-accent" />
                          <p className="text-xs text-muted">{item.when}</p>
                          <p className="font-semibold">{item.what}</p>
                          <p className="text-sm text-muted">{item.where}</p>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div role="tablist" aria-label="About me" className="grid shrink-0 grid-cols-3 gap-1 bg-soft p-2">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                aria-controls="phone-screen"
                onClick={() => setTab(id)}
                className="flex cursor-pointer flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium text-muted transition aria-selected:bg-accent aria-selected:text-on-accent"
              >
                <Icon className="size-4" aria-hidden /> {label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
