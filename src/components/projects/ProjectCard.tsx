import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Chips from "@/components/ui/Chips";
import { screenshotsFor } from "@/lib/screenshots";
import type { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  const [cover] = screenshotsFor(project.slug);
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-accent">
      {cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} alt={`${project.title} screenshot`} loading="lazy" className="mb-6 h-64 w-full rounded-2xl object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
      )}
      <p className="font-mono text-xs text-accent">{project.category}</p>
      <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-2xl">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{project.title}</Link>
        <ArrowUpRight className="size-5 shrink-0 transition group-hover:rotate-45" aria-hidden />
      </h3>
      <p className="mt-1 text-sm text-muted">{[project.platform, project.audience].filter(Boolean).join(" · ")}</p>
      <p className="mt-4 mb-6 text-muted">{project.summary}</p>
      <div className="mt-auto"><Chips items={project.highlights} /></div>
    </article>
  );
}
