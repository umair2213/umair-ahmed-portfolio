import { ArrowDown, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { HeroPortrait } from "./HeroPortrait";
import { MagneticLink } from "./MagneticLink";
import { Reveal } from "./Reveal";
import { RotatingText } from "./RotatingText";

// Phrases describe the work shown in the projects and certifications, not aspirations.
const SPECIALISATIONS = ["LLM applications", "Agentic workflows", "RAG systems", "LLM fine-tuning"];

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.4fr_1fr] md:pt-24 overflow-x-clip">
      <Reveal>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
          <MapPin size={13} aria-hidden="true" /> {profile.location}
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-2 text-xl font-medium text-accent sm:text-2xl">{profile.title}</p>
        <p className="mt-2 text-base font-medium text-ink sm:text-lg">
          Specialising in <RotatingText words={SPECIALISATIONS} />
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticLink href="#projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent hover:opacity-90">
            Explore Projects <ArrowDown size={16} aria-hidden="true" />
          </MagneticLink>
          <MagneticLink href={withBasePath(profile.cv)} download className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium hover:border-accent">
            <Download size={16} aria-hidden="true" /> Download CV
          </MagneticLink>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink">
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="relative justify-self-center md:justify-self-end">
        <HeroPortrait />
      </Reveal>
    </section>
  );
}
