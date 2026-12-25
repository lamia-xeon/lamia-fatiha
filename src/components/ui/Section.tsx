import Reveal from "./Reveal";

export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <h2 id={`${id}-heading`} className="mb-12 font-display text-5xl font-bold tracking-tighter sm:text-7xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
