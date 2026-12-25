import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg bg-surface p-7 transition hover:bg-soft">
      <div className="flex items-start justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}/images/icons/${project.slug}.png`} alt="" width={64} height={64} loading="lazy" className="size-16 rounded-lg" />
        <ArrowUpRight className="size-6 text-accent transition group-hover:rotate-45" aria-hidden />
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>
      </h3>
      <p className="mt-1 text-sm font-semibold text-accent">{[project.platform, project.audience].filter(Boolean).join(" · ")}</p>
      <p className="mt-4 text-muted">{project.summary}</p>
    </article>
  );
}
