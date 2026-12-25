import Link from "next/link";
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
              <span className="relative block aspect-[9/19] overflow-hidden rounded-[2rem] border-[6px] border-[#060b12] bg-gradient-to-b from-[#24456a] to-[#0f1c2b]">
                <span aria-hidden className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#060b12]" />
                {screen ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={screen} alt={`${project.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
                ) : (
                  <span className="grid h-full place-content-center gap-2 p-4 text-center">
                    <span className="font-display text-xl font-bold sm:text-2xl">{project.title}</span>
                    <span className="text-xs opacity-70">Screenshot coming soon</span>
                  </span>
                )}
              </span>
              <span className="mt-4 block text-center text-sm font-medium">{project.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
