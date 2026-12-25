import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import NamedIcon from "@/components/ui/NamedIcon";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import PhoneShowcase from "@/components/projects/PhoneShowcase";
import ProjectCard from "@/components/projects/ProjectCard";
import { games, pocketx } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Reveal className="rounded-lg bg-deep px-5 pb-6 pt-12 text-on-deep sm:px-10">
        <PhoneShowcase />
      </Reveal>
      <Reveal className="mt-3">
        <article className="grid gap-8 rounded-lg bg-surface p-7 sm:p-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-sm text-muted">Work project</p>
            <h3 className="mt-2 font-display text-4xl font-bold tracking-tight">{pocketx.title}</h3>
            <p className="mt-4 max-w-xl text-lg text-muted">{pocketx.summary}</p>
            <div className="mt-6"><Chips items={pocketx.stack} /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/projects/${pocketx.slug}`}>View details</Button>
              <Button href={pocketx.playUrl} variant="secondary">Google Play</Button>
            </div>
          </div>
          <ul aria-label="Business modules" className="self-center">
            {pocketx.features.map((module) => (
              <li key={module} className="flex items-center gap-4 border-b border-line py-3 font-display text-xl font-medium last:border-0">
                <NamedIcon name={module} className="size-5 text-accent" /> {module}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {games.map((game, i) => (
          <Reveal key={game.slug} delay={i * 0.08}><ProjectCard project={game} /></Reveal>
        ))}
      </div>
    </Section>
  );
}
