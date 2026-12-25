import { ArrowUpRight, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const contacts = [
  { label: "Phone", Icon: Phone, value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
  { label: "LinkedIn", Icon: FaLinkedinIn, value: "in/lamia-fatiha", href: profile.linkedin },
  { label: "GitHub", Icon: FaGithub, value: "lamia-xeon", href: profile.github },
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
              <p className="flex items-center gap-2 text-sm opacity-70"><item.Icon className="size-4" aria-hidden /> {item.label}</p>
              <a href={item.href} className="mt-1 inline-block font-medium hover:underline">{item.value}</a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
