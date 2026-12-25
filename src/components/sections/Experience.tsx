import { Plus } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chips from "@/components/ui/Chips";
import { experience } from "@/data/experience";

const shown = 4;

function Points({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((job) => (
          <li key={job.role} className="border-t border-line py-10">
            <Reveal className="grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <p className="font-display text-xl text-muted">{job.period}</p>
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight">{job.role}</h3>
                <p className="mt-1 font-medium text-accent">{job.company}</p>
                {job.responsibilities.length > 0 && (
                  <div className="mt-6 max-w-2xl">
                    <Points items={job.responsibilities.slice(0, shown)} />
                    <details className="group mt-3">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-2 text-sm font-semibold text-accent">
                        <Plus className="size-4 transition group-open:rotate-45" aria-hidden />
                        <span className="group-open:hidden">Show more</span>
                        <span className="hidden group-open:inline">Show less</span>
                      </summary>
                      <div className="mt-2"><Points items={job.responsibilities.slice(shown)} /></div>
                    </details>
                  </div>
                )}
                {job.stack.length > 0 && <div className="mt-6"><Chips items={job.stack} /></div>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
