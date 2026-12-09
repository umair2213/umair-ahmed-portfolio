import { Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const btn = "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m open to freelance projects and professional opportunities in AI engineering. Send a message with a
            short description of what you have in mind and I&apos;ll get back to you.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
            <Mail size={16} aria-hidden="true" />
            Or email directly:{" "}
            <a href={`mailto:${profile.email}`} className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
              {profile.email}
            </a>
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
            <Phone size={16} aria-hidden="true" />
            Or call or message:{" "}
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
              {profile.phone}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={btn}>
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
