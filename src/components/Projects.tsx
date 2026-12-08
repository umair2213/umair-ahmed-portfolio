import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const hasMedia = p.images.length > 0 || Boolean(p.video);
  return (
    <Reveal className="h-full" delay={index * 0.08}>
      <article className="lift flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
        {hasMedia && (
          <div className="space-y-3 border-b border-line bg-bg p-3 sm:p-4">
            {p.video && (
              <video
                controls
                preload="none"
                playsInline
                poster={p.video.poster}
                className="aspect-video w-full rounded-xl border border-line bg-black"
              >
                <source src={p.video.src} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            )}
            {p.images.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {p.images.map((img) => (
                  <div key={img.src} className="relative aspect-video overflow-hidden rounded-xl border border-line">
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 45vw, 250px" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
          <p className="mt-3 text-sm font-medium text-ink">{p.problem}</p>
          <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
            {p.tech.map((t) => (
              <li key={t} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">{t}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 pt-6">
            {p.links.map((l) => (
              <a
                key={l.href + l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:text-accent hover:underline"
              >
                {l.label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
