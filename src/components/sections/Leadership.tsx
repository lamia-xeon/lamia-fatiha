import Section from "@/components/ui/Section";
import { leadership } from "@/data/leadership";

export default function Leadership() {
  return (
    <Section id="leadership" title="Activities">
      <div className="grid gap-5 md:grid-cols-3">
        {leadership.map((item) => (
          <article key={item.role} className="glass h-full rounded-lg p-6 transition hover:-translate-y-2 hover:border-accent">
            <h3 className="font-semibold">{item.role}</h3>
            <p className="mt-1 text-sm text-muted">{item.organisation}</p>
            {item.period && <p className="mt-2 text-sm text-muted">{item.period}</p>}
            {item.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-accent">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
