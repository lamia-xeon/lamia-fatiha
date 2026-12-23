import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import ProjectCard from "@/components/projects/ProjectCard";
import { games, pocketx } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" index="03" label="Projects" title="Apps that are out in the world.">
      <Reveal>
        <article className="grid gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-mono text-xs text-accent">Featured case study · Xeon Technology Limited</p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">{pocketx.title}</h3>
            <p className="mt-4 max-w-xl text-muted">{pocketx.summary}</p>
            <div className="mt-6"><Chips items={pocketx.stack} /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/projects/${pocketx.slug}`}>Read the case study</Button>
              <Button href={pocketx.playUrl} variant="secondary">Google Play</Button>
            </div>
          </div>
          <ul aria-label="Business modules" className="grid grid-cols-2 gap-3 self-center">
            {pocketx.features.map((module) => (
              <li key={module} className="rounded-2xl border border-line bg-bg p-5 last:col-span-2">{module}</li>
            ))}
          </ul>
        </article>
      </Reveal>
      <h3 className="mt-16 mb-6 font-mono text-sm">Personal projects · educational games</h3>
      <div className="grid gap-5 md:grid-cols-3">
        {games.map((game, i) => (
          <Reveal key={game.slug} delay={i * 0.1}><ProjectCard project={game} /></Reveal>
        ))}
      </div>
    </Section>
  );
}
