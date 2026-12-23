import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`, Icon: Phone },
  { label: "LinkedIn", value: "in/lamia-fatiha", href: profile.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", value: "lamia-xeon", href: profile.github, Icon: FaGithub },
];

export default function Contact() {
  return (
    <Section id="contact" index="07" label="Contact" title="Have a role or an idea? Let's talk.">
      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {contacts.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a href={href} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-accent">
                <Icon className="size-5 shrink-0 text-accent" aria-hidden />
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-muted">{label}</span>
                  <span className="block break-words">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8"><Button href={`mailto:${profile.email}`}>Email me</Button></div>
        <p className="mt-6 text-sm text-muted">{profile.location}</p>
      </Reveal>
    </Section>
  );
}
