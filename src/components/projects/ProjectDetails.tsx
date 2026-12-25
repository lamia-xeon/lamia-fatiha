import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import ProjectGallery from "./ProjectGallery";
import { screenshotsFor } from "@/lib/screenshots";
import type { Project } from "@/types";

export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2.5fr] md:gap-8">
      <h2 className="text-sm font-medium text-accent">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function ProjectDetails({ project, children }: { project: Project; children?: React.ReactNode }) {
  const images = screenshotsFor(project.slug);
  return (
    <article className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden /> All projects
      </Link>
      <header className="py-10">
        <p className="text-sm font-medium text-accent">{project.category}</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tighter sm:text-6xl">{project.title}</h1>
        <p className="mt-3 text-muted">{[project.platform, project.status, project.audience].filter(Boolean).join(" · ")}</p>
        <p className="mt-6 max-w-2xl text-lg">{project.summary}</p>
        <div className="mt-8">
          <Button href={project.playUrl}><FaGooglePlay aria-hidden /> View on Google Play</Button>
        </div>
      </header>
      {images.length > 0 && (
        <section aria-labelledby="screenshots-heading" className="border-t border-line py-10">
          <h2 id="screenshots-heading" className="mb-6 text-sm font-medium text-accent">Screenshots</h2>
          <ProjectGallery title={project.title} images={images} />
          {project.slug === "pocketx" && (
            <p className="mt-6 text-sm text-muted">Business data and personal details are blurred.</p>
          )}
        </section>
      )}
      {children ?? (
        <>
          <Block title="Highlights"><List items={project.highlights} /></Block>
          <Block title="Key features"><Chips items={project.features} /></Block>
          {project.stack.length > 0 && <Block title="Technology"><Chips items={project.stack} /></Block>}
        </>
      )}
    </article>
  );
}
