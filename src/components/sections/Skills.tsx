import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import NamedIcon from "@/components/ui/NamedIcon";
import { skillGroups } from "@/data/skills";

// Tile sizes and colours, by position, so the grid has a clear focal point.
const layout = [
  "bg-deep text-on-deep sm:col-span-2 lg:row-span-2",
  "bg-surface sm:col-span-2",
  "bg-soft",
  "bg-surface",
  "bg-surface",
  "bg-soft sm:col-span-2 lg:col-span-3",
  "bg-surface sm:col-span-2",
  "bg-soft sm:col-span-2",
  "bg-surface sm:col-span-2 lg:col-span-4",
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-flow-dense gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 4) * 0.05} className={`rounded-lg p-7 ${layout[i] ?? "bg-surface"}`}>
            <h3 className="flex items-center gap-2 text-sm opacity-75"><NamedIcon name={group.title} /> {group.title}</h3>
            <ul className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 font-display font-medium ${i === 0 ? "flex-col text-3xl sm:text-4xl" : "text-xl"}`}>
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
