import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const contacts = [
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
  { label: "LinkedIn", value: "in/lamia-fatiha", href: profile.linkedin },
  { label: "GitHub", value: "lamia-xeon", href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal className="rounded-lg bg-deep p-7 text-on-deep sm:p-14">
        <h2 id="contact-heading" className="font-display text-5xl font-bold tracking-tighter sm:text-7xl">Contact</h2>
        <p className="mt-4 text-lg opacity-80">You can reach me by email, phone or LinkedIn.</p>
        <a href={`mailto:${profile.email}`} className="mt-10 inline-flex items-center gap-3 break-all font-display text-2xl font-medium underline decoration-1 underline-offset-8 hover:opacity-80 sm:text-4xl">
          {profile.email} <ArrowUpRight className="size-7 shrink-0" aria-hidden />
        </a>
        <ul className="mt-12 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
          {contacts.map((item) => (
            <li key={item.label}>
              <p className="text-sm opacity-70">{item.label}</p>
              <a href={item.href} className="mt-1 inline-block font-medium hover:underline">{item.value}</a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
