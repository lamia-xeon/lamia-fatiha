import { Blocks } from "lucide-react";
import { SiAndroid, SiAndroidstudio, SiApollographql, SiBootstrap, SiClaude, SiCss, SiExpo, SiFigma, SiGit, SiGithub, SiGraphql, SiHtml5, SiJavascript, SiKotlin, SiMysql, SiNextdotjs, SiNodedotjs, SiPostman, SiPrisma, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { skillGroups } from "@/data/skills";

// Skills without an entry here get a generic icon, so adding one only needs data.
const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "React Native": SiReact, Expo: SiExpo, Android: SiAndroid, "Android TV / Smart TV": SiAndroid,
  "React.js": SiReact, "Next.js": SiNextdotjs, "Tailwind CSS": SiTailwindcss, Bootstrap: SiBootstrap,
  "React Hooks": SiReact, "Apollo Client": SiApollographql, "Node.js": SiNodedotjs, GraphQL: SiGraphql,
  Prisma: SiPrisma, MySQL: SiMysql, JavaScript: SiJavascript, TypeScript: SiTypescript, Kotlin: SiKotlin,
  HTML: SiHtml5, CSS: SiCss, Git: SiGit, GitHub: SiGithub, Postman: SiPostman, Figma: SiFigma,
  "Android Studio": SiAndroidstudio, Claude: SiClaude,
};

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="The tools I work with.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.08}>
            <div className="h-full rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-mono text-sm text-accent">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = icons[skill] ?? Blocks;
                  return (
                    <li key={skill} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-accent">
                      <Icon className="size-4" aria-hidden /> {skill}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
