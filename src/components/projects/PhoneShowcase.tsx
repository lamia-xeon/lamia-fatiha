import Link from "next/link";
import PhoneFrame from "./PhoneFrame";
import { screenshotsFor } from "@/lib/screenshots";
import { allProjects } from "@/data/projects";

const poses = [
  { turn: "24deg", lift: "0rem" },
  { turn: "10deg", lift: "2.5rem" },
  { turn: "-10deg", lift: "0rem" },
  { turn: "-24deg", lift: "2.5rem" },
];

// A frame shows the app's first screenshot. Without one it stays visibly empty.
export default function PhoneShowcase() {
  return (
    <ul className="phones grid grid-cols-2 gap-4 pb-8 sm:gap-8 lg:grid-cols-4">
      {allProjects.map((project, i) => {
        const [screen] = screenshotsFor(project.slug);
        return (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="phone block" style={{ "--turn": poses[i % 4].turn, "--lift": poses[i % 4].lift } as React.CSSProperties}>
              <PhoneFrame src={screen} alt={`${project.title} screenshot`}>
                <span className="grid h-full place-content-center gap-2 p-4 text-center">
                  <span className="font-display text-xl font-bold sm:text-2xl">{project.title}</span>
                  <span className="text-xs opacity-70">Screenshot coming soon</span>
                </span>
              </PhoneFrame>
              <span className="mt-4 block text-center text-sm font-medium">{project.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
