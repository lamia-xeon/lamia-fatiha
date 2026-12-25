import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import NamedIcon from "@/components/ui/NamedIcon";
import { profile } from "@/data/profile";

export default function About() {
  const [lead, ...rest] = profile.about;
  return (
    <Section id="about" title="About me">
      <Reveal>
        <p className="max-w-4xl font-display text-2xl leading-snug sm:text-4xl">{lead}</p>
        <div className="mt-8 grid gap-6 text-lg text-muted md:grid-cols-2">
          {rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <ul aria-label="Areas I work in" className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 font-medium text-accent">
          {profile.focus.map((item) => (
            <li key={item} className="flex items-center gap-2"><NamedIcon name={item} /> {item}</li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
