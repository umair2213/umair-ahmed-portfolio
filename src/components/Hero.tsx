import Image from "next/image";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.4fr_1fr] md:pt-24 overflow-x-clip">
      <Reveal>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
          <MapPin size={13} aria-hidden="true" /> {profile.location}
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-2 text-xl font-medium text-accent sm:text-2xl">{profile.title}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90">
            Explore Projects <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent">
            <Download size={16} aria-hidden="true" /> Download CV
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink">
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="relative justify-self-center md:justify-self-end">
        {/* Soft silver light behind the portrait. Sits under the photo and never touches the text column. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--bg-silver-strong),transparent)]"
        />
        <div className="relative h-72 w-72 overflow-hidden rounded-3xl border border-line bg-surface shadow-photo sm:h-80 sm:w-80">
          <Image src={profile.photo} alt="Portrait of Umair Ahmed" fill priority sizes="(max-width: 640px) 288px, 320px" className="object-cover object-top" />
        </div>
      </Reveal>
    </section>
  );
}
