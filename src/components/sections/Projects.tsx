import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import ProjectCard from "@/components/projects/ProjectCard";
import { games, pocketx } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Reveal>
        <Tilt max={3}>
          <article className="glass grid gap-10 rounded-lg p-6 [transform-style:preserve-3d] sm:p-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="[transform:translateZ(30px)]">
              <p className="text-sm text-muted">Work project · Xeon Technology Limited</p>
              <h3 className="mt-2 text-3xl font-semibold">{pocketx.title}</h3>
              <p className="mt-3 max-w-xl text-muted">{pocketx.summary}</p>
              <div className="mt-5"><Chips items={pocketx.stack} /></div>
              <div className="relative z-10 mt-7 flex flex-wrap gap-3">
                <Button href={`/projects/${pocketx.slug}`}>View details</Button>
                <Button href={pocketx.playUrl} variant="secondary">Google Play</Button>
              </div>
            </div>
            <ul aria-label="Business modules" className="stack3d self-center">
              {pocketx.features.map((module, i) => (
                <li key={module} style={{ "--i": i } as React.CSSProperties}>{module}</li>
              ))}
            </ul>
          </article>
        </Tilt>
      </Reveal>
      <h3 className="mb-5 mt-14 font-medium">Personal projects</h3>
      <div className="grid gap-5 md:grid-cols-3">
        {games.map((game, i) => (
          <Reveal key={game.slug} delay={i * 0.12}><ProjectCard project={game} /></Reveal>
        ))}
      </div>
    </Section>
  );
}
