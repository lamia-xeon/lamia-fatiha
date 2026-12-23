import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section id="education" index="05" label="Education" title="Academic background.">
      <ul className="divide-y divide-line border-y border-line">
        {education.map((item) => (
          <li key={item.degree}>
            <Reveal className="grid gap-2 py-7 md:grid-cols-[1fr_2.5fr_1fr] md:gap-8">
              <p className="font-mono text-sm text-muted">{item.period}</p>
              <div>
                <h3 className="font-display text-xl">{item.degree}</h3>
                <p className="text-muted">{item.institution}</p>
              </div>
              <p className="font-mono text-sm md:text-right">{item.result}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
