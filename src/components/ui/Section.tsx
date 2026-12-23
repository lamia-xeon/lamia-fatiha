import Reveal from "./Reveal";

export default function Section({ id, index, label, title, children }: { id: string; index: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="mb-12">
          <p className="font-mono text-sm text-accent">{index} / {label}</p>
          <h2 id={`${id}-heading`} className="mt-3 max-w-2xl font-display text-3xl leading-tight sm:text-5xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
