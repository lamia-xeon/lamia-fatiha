import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { leadership } from "@/data/leadership";

export default function Leadership() {
  return (
    <Section id="leadership" index="06" label="Leadership & Activities" title="Beyond the code.">
      <div className="grid gap-5 md:grid-cols-3">
        {leadership.map((item, i) => (
          <Reveal key={item.role} delay={i * 0.1}>
            <article className="h-full border-t-2 border-accent pt-5">
              <h3 className="font-display text-xl">{item.role}</h3>
              <p className="mt-1 text-muted">{item.organisation}</p>
              {item.period && <p className="mt-2 font-mono text-sm text-muted">{item.period}</p>}
              {item.points.length > 0 && (
                <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-accent">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
