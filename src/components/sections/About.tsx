import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Tilt max={3} className="h-full">
            <div className="glass h-full space-y-4 rounded-lg p-7 text-lg text-muted sm:p-10">
              {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Tilt>
        </Reveal>
        <div className="grid content-start gap-3">
          <h3 className="text-sm font-medium text-muted">Areas I work in</h3>
          {profile.focus.map((item, i) => (
            <Reveal key={item} delay={i * 0.07}>
              <div className="glass flex items-center gap-4 rounded-md p-4 transition hover:translate-x-2 hover:border-accent">
                <span aria-hidden className="size-2.5 rotate-45 bg-accent" /> {item}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
