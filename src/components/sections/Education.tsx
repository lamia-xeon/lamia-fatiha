import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul>
        {education.map((item) => (
          <li key={item.degree} className="border-t border-line">
            <Reveal className="grid gap-2 py-7 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <p className="text-muted">{item.period}</p>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{item.degree}</h3>
                <p className="text-muted">{item.institution}</p>
                <p className="mt-1 text-sm font-semibold text-accent">{item.result}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
