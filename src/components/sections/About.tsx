import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" index="01" label="About" title="I like seeing an app through, from first screen to release.">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="space-y-5 text-lg text-muted">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="font-mono text-sm">Focus</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {profile.focus.map((item) => <li key={item} className="py-3">{item}</li>)}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
