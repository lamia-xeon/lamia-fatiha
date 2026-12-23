import { MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import HeroVisual from "./HeroVisual";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative">
      <div className="grid-backdrop absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <p className="font-mono text-sm text-accent">{profile.title}</p>
          <h1 id="hero-heading" className="mt-6 font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">{profile.heading}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#projects">View Projects</Button>
            <Button href="/#contact" variant="secondary">Contact</Button>
          </div>
          <ul className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted">
            <li><a href={profile.github} className="inline-flex items-center gap-2 hover:text-accent"><FaGithub aria-hidden /> GitHub</a></li>
            <li><a href={profile.linkedin} className="inline-flex items-center gap-2 hover:text-accent"><FaLinkedinIn aria-hidden /> LinkedIn</a></li>
            <li className="inline-flex items-center gap-2"><MapPin className="size-4" aria-hidden /> {profile.location}</li>
          </ul>
        </Reveal>
        <HeroVisual />
      </div>
    </section>
  );
}
