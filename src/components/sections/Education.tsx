import Section from "@/components/ui/Section";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="glass divide-y divide-line rounded-lg">
        {education.map((item) => (
          <li key={item.degree} className="flex flex-wrap justify-between gap-x-8 gap-y-2 p-6 transition-all hover:pl-9">
            <div>
              <h3 className="font-semibold">{item.degree}</h3>
              <p className="text-muted">{item.institution}</p>
            </div>
            <div className="text-sm text-muted sm:text-right">
              <p>{item.period}</p>
              <p>{item.result}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
