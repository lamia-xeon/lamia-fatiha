import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chips from "@/components/ui/Chips";
import ExperienceTimeline from "./ExperienceTimeline";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ExperienceTimeline>
        <ol className="space-y-6">
          {experience.map((job) => (
            <li key={job.role} className="relative">
              <span aria-hidden className="absolute -left-8 top-8 size-3.5 rounded-full border-2 border-accent bg-bg" />
              <Reveal>
                <div className="glass rounded-lg p-6 sm:p-9">
                  <p className="text-sm text-muted">{job.period}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{job.role}</h3>
                  <p className="text-accent">{job.company}</p>
                  {job.scope && <p className="mt-4 max-w-3xl text-muted">{job.scope}</p>}
                  {job.responsibilities.length > 0 && (
                    <ul className="mt-5 grid list-disc gap-x-10 gap-y-2 pl-5 marker:text-accent md:grid-cols-2">
                      {job.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {job.stack.length > 0 && <div className="mt-6"><Chips items={job.stack} /></div>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </ExperienceTimeline>
    </Section>
  );
}
