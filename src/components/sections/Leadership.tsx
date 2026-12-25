import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import NamedIcon from "@/components/ui/NamedIcon";
import { leadership } from "@/data/leadership";

export default function Leadership() {
  return (
    <Section id="leadership" title="Activities">
      <div className="grid gap-3 md:grid-cols-3">
        {leadership.map((item, i) => (
          <Reveal key={item.role} delay={i * 0.08} className="rounded-lg bg-surface p-7">
            <NamedIcon name={item.role} className="mb-5 size-7 text-accent" />
            <h3 className="font-display text-2xl font-bold tracking-tight">{item.role}</h3>
            <p className="mt-2 text-muted">{item.organisation}</p>
            {item.period && <p className="mt-2 text-sm font-semibold text-accent">{item.period}</p>}
            {item.points.length > 0 && (
              <ul className="mt-4 space-y-1">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
