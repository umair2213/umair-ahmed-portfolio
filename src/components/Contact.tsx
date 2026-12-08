import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const btn = "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <Reveal>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          I&apos;m open to freelance projects and professional opportunities in AI engineering. If you have something in mind, get in touch.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white hover:opacity-90">
            <Mail size={16} aria-hidden="true" /> {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={btn}><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={btn}><GithubIcon className="h-4 w-4" /> GitHub</a>
        </div>
      </Reveal>
    </Section>
  );
}
