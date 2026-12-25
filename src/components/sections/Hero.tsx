import { Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import HeroPhone from "@/components/sections/HeroPhone";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const social = "grid size-12 place-items-center rounded-md bg-soft text-xl transition hover:bg-accent hover:text-on-accent";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
      <Reveal>
        <p className="text-lg text-muted">Hi, I&apos;m {profile.name}.</p>
        <h1 id="hero-heading" className="mt-4 font-display text-[3.5rem] font-bold leading-[0.95] tracking-tighter sm:text-8xl lg:text-[6.75rem]">
          Software{" "}
          <span className="flow-text block w-fit text-accent">engineer.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="/#projects">View projects</Button>
          <Button href="/Lamia_Fatiha_CV.pdf" variant="secondary" download>
            <Download className="size-4" aria-hidden /> Download CV
          </Button>
          <a href={profile.github} aria-label="GitHub" className={social}><FaGithub aria-hidden /></a>
          <a href={profile.linkedin} aria-label="LinkedIn" className={social}><FaLinkedinIn aria-hidden /></a>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <HeroPhone />
        <p className="mt-2 text-center text-sm text-muted">Tap the tabs to look around.</p>
      </Reveal>
    </section>
  );
}
