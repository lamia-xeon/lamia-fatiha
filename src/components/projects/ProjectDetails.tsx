import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { CheckList, DetailCard, IconList, TechCard } from "./DetailCard";
import PhoneFrame from "./PhoneFrame";
import ProjectGallery from "./ProjectGallery";
import { allProjects, pocketx } from "@/data/projects";
import { screenshotsFor } from "@/lib/screenshots";
import type { Project } from "@/types";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The first screenshot stands in the middle, the next two lean in from the sides.
const poses = [
  { place: "order-2 z-10 w-[40%]", turn: "0deg", lift: "0rem" },
  { place: "order-1 -mr-[2%] w-[32%]", turn: "22deg", lift: "3.5rem" },
  { place: "order-3 -ml-[2%] w-[32%]", turn: "-22deg", lift: "3.5rem" },
];

export default function ProjectDetails({ project, children }: { project: Project; children?: React.ReactNode }) {
  const images = screenshotsFor(project.slug);
  const next = allProjects[(allProjects.findIndex((p) => p.slug === project.slug) + 1) % allProjects.length];
  const facts = [
    { label: "Platform", value: project.platform },
    { label: "Status", value: project.status },
    ...(project.audience ? [{ label: "Made for", value: project.audience }] : []),
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden /> All projects
      </Link>

      <header className="grid items-center gap-10 py-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <div className="flex items-center gap-4">
            {project.slug !== pocketx.slug && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`${basePath}/images/icons/${project.slug}.png`} alt="" width={56} height={56} className="size-14 rounded-lg" />
            )}
            <p className="font-medium text-accent">{project.category}</p>
          </div>
          <h1 className="mt-5 font-display text-5xl font-bold tracking-tighter sm:text-7xl">{project.title}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{project.summary}</p>
          <div className="mt-8">
            <Button href={project.playUrl}><FaGooglePlay aria-hidden /> View on Google Play</Button>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {images.length > 0 && (
          <div aria-hidden className="phones flex h-80 justify-center overflow-hidden rounded-lg bg-deep pt-8 sm:h-[30rem] sm:pt-10">
            {images.slice(0, 3).map((src, i) => (
              <div key={src} className={`shrink-0 ${poses[i].place}`}>
                <div className="phone" style={{ "--turn": poses[i].turn, "--lift": poses[i].lift } as React.CSSProperties}>
                  <PhoneFrame src={src} alt="" eager />
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      <div className="grid gap-3 lg:grid-cols-6">
        {children ?? (
          <>
            <DetailCard title="Highlights" className="lg:col-span-2"><CheckList items={project.highlights} /></DetailCard>
            <DetailCard title="Features" className="lg:col-span-4">
              <IconList items={project.features.filter((f) => !project.highlights.includes(f))} className="sm:grid-cols-2" />
            </DetailCard>
          </>
        )}
        {project.stack.length > 0 && <TechCard items={project.stack} />}
      </div>

      {images.length > 0 && (
        <ProjectGallery title={project.title} images={images} />
      )}

      <Reveal>
        <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6 rounded-lg bg-surface p-7 transition hover:bg-soft sm:p-10">
          <span>
            <span className="block text-sm text-muted">Next project</span>
            <span className="mt-1 block font-display text-3xl font-bold tracking-tight sm:text-5xl">{next.title}</span>
          </span>
          <ArrowRight className="size-8 shrink-0 text-accent transition group-hover:translate-x-2" aria-hidden />
        </Link>
      </Reveal>
    </article>
  );
}
