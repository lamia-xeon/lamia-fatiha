import { Check } from "lucide-react";
import NamedIcon from "@/components/ui/NamedIcon";
import Reveal from "@/components/ui/Reveal";

export function DetailCard({ title, className = "", children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <Reveal className={`rounded-lg bg-surface p-7 sm:p-8 ${className}`}>
      <h2 className="mb-5 font-display text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </Reveal>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden /> {item}
        </li>
      ))}
    </ul>
  );
}

export function IconList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-x-10 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-4 border-b border-line py-3 font-medium">
          <NamedIcon name={item} className="size-5 text-accent" /> {item}
        </li>
      ))}
    </ul>
  );
}

export function TechCard({ items }: { items: string[] }) {
  return (
    <Reveal className="rounded-lg bg-deep p-7 text-on-deep sm:p-8 lg:col-span-6">
      <h2 className="mb-6 font-display text-2xl font-bold tracking-tight">Technology</h2>
      <ul className="flex flex-wrap gap-x-10 gap-y-5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 font-display text-lg font-medium">
            <NamedIcon name={item} className="size-6 opacity-80" /> {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
