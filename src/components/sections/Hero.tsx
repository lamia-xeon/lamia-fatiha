import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import HeroPortrait from "./HeroPortrait";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";

const social = "glass grid size-11 place-items-center rounded-md transition hover:-translate-y-1 hover:text-accent";

export default function Hero() {
  const marquee = skillGroups.filter((g) => g.title !== "Spoken Languages" && g.title !== "AI Development Tools").flatMap((g) => g.skills);
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div className="blob left-[-10%] top-[5%]" />
        <div className="blob right-[-5%] top-[30%] [animation-delay:-8s]" />
        <div className="floor" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pt-12 sm:px-8 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="order-2 lg:order-1">
            <p className="glass inline-block rounded-md px-4 py-1.5 text-sm text-muted">Hello, I&apos;m</p>
            <h1 id="hero-heading" className="gradient-text mt-4 pb-2 text-5xl font-semibold tracking-tight sm:text-7xl">{profile.name}</h1>
            <p className="mt-3 text-lg font-medium text-accent sm:text-xl">{profile.role}</p>
            <p className="mt-5 max-w-xl text-lg text-muted">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/#projects">View projects</Button>
              <Button href="/#contact" variant="secondary">Contact me</Button>
              <a href={profile.github} aria-label="GitHub" className={social}><FaGithub aria-hidden /></a>
              <a href={profile.linkedin} aria-label="LinkedIn" className={social}><FaLinkedinIn aria-hidden /></a>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <HeroPortrait name={profile.name} />
          </div>
        </div>
        <dl className="mt-16 grid gap-4 sm:grid-cols-3">
          {profile.facts.map((fact) => (
            <Tilt key={fact.label}>
              <div className="glass h-full rounded-lg p-5">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 font-medium">{fact.value}</dd>
              </div>
            </Tilt>
          ))}
        </dl>
      </div>
      <div aria-hidden className="relative mt-16 overflow-hidden border-y border-line bg-surface/60 py-4">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 gap-10 pr-10 text-muted">
              {marquee.map((skill) => <li key={skill} className="flex items-center gap-10 whitespace-nowrap">{skill}<span className="size-1.5 rounded-md bg-accent" /></li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
