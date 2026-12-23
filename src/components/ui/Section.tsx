import Reveal from "./Reveal";

export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="relative">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal className="mb-10 flex items-center gap-5">
          <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}
