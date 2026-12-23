import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chips from "@/components/ui/Chips";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="From intern to software engineer.">
      <ol className="relative border-l border-line">
        {experience.map((job) => (
          <li key={job.role} className="relative pb-14 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-accent bg-bg" />
            <Reveal>
              <p className="font-mono text-sm text-muted">{job.period}</p>
              <h3 className="mt-2 font-display text-2xl">{job.role}</h3>
              <p className="text-accent">{job.company}{job.domain && ` · ${job.domain}`}</p>
              {job.scope && <p className="mt-4 max-w-3xl text-muted">{job.scope}</p>}
              {job.responsibilities.length > 0 && (
                <ul className="mt-5 grid max-w-4xl list-disc gap-2 pl-5 marker:text-accent md:grid-cols-2 md:gap-x-10">
                  {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {job.stack.length > 0 && <div className="mt-6"><Chips items={job.stack} /></div>}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
