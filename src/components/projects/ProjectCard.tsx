import Link from "next/link";
import { ArrowUpRight, Blocks, Calculator, Puzzle } from "lucide-react";
import Tilt from "@/components/ui/Tilt";
import { screenshotsFor } from "@/lib/screenshots";
import type { Project } from "@/types";

const icons: Record<string, typeof Blocks> = { "think-and-learn": Puzzle, "count-and-learn": Calculator, "pop-and-learn": Blocks };

export default function ProjectCard({ project }: { project: Project }) {
  const [cover] = screenshotsFor(project.slug);
  const Icon = icons[project.slug] ?? Blocks;
  return (
    <Tilt className="h-full" max={9}>
      <article className="glass relative flex h-full flex-col rounded-lg p-5 [transform-style:preserve-3d]">
        <div className="relative mb-5 grid h-48 place-items-center overflow-hidden rounded-md bg-gradient-to-br from-tint to-accent/30">
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt={`${project.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
          ) : (
            <span className="float grid size-24 rotate-6 place-items-center rounded-lg bg-surface text-accent">
              <Icon className="size-11" aria-hidden />
            </span>
          )}
        </div>
        <h4 className="flex items-start justify-between gap-2 text-lg font-semibold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-10 after:rounded-lg">{project.title}</Link>
          <ArrowUpRight className="size-5 shrink-0 text-accent transition group-hover/tilt:rotate-45" aria-hidden />
        </h4>
        <p className="mt-1 text-sm text-accent">{[project.platform, project.audience].filter(Boolean).join(" · ")}</p>
        <p className="mt-3 text-sm text-muted">{project.summary}</p>
      </article>
    </Tilt>
  );
}
