import { Plus } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chips from "@/components/ui/Chips";
import { TimelineDot, TimelineRail } from "@/components/ui/Timeline";
import { experience } from "@/data/experience";

const shown = 4;
// Horizontal position of the line: left edge on small screens, between dates and details on large ones.
const rail = "left-2 lg:left-[19.5rem]";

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
      <div className="relative">
        <TimelineRail className={`bottom-0 top-3 ${rail}`} />
        <ol className="space-y-16">
          {experience.map((job, i) => (
            <li key={job.role} className="relative pl-10 lg:pl-0">
              <TimelineDot current={i === 0} className={`top-1.5 lg:top-3 ${rail}`} />
              <Reveal className="grid gap-2 lg:grid-cols-[17rem_1fr] lg:gap-20">
                <p className="font-display text-lg text-muted lg:whitespace-nowrap lg:pt-1.5 lg:text-right">{job.period}</p>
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
      </div>
    </Section>
  );
}
