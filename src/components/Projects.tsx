import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { withBasePath } from "@/lib/base-path";
import { ProjectBrowser } from "./ProjectBrowser";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

function FeaturedCard({ p, index }: { p: Project; index: number }) {
  const hasMedia = p.images.length > 0 || Boolean(p.video);
  return (
    <Reveal className="h-full" delay={index * 0.08}>
      <TiltCard radius="rounded-3xl">
        <article className="lift group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
          {hasMedia && (
            <div className="space-y-3 border-b border-line bg-bg p-3 sm:p-4">
              {p.video && (
                <video
                  controls
                  preload="none"
                  playsInline
                  poster={withBasePath(p.video.poster)}
                  className="aspect-video w-full rounded-xl border border-line bg-black"
                >
                  <source src={withBasePath(p.video.src)} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              )}
              {p.images.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {p.images.map((img) => (
                    <div key={img.src} className="relative aspect-video overflow-hidden rounded-xl border border-line">
                      <Image
                        src={withBasePath(img.src)}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 768px) 45vw, 250px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")} · {p.category}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
            <p className="mt-3 font-medium text-ink">{p.problem}</p>
            <p className="mt-3 leading-relaxed text-muted">{p.overview}</p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
              {p.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
              <span className="font-medium text-ink">Key detail: </span>
              {p.challenge}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
              {p.tech.map((t) => (
                <li key={t} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">{t}</li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 pt-6">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {l.label} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {featured.map((p, i) => (
          <FeaturedCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      <div className="mt-20">
        <h3 className="text-xl font-semibold tracking-tight">All projects</h3>
        <p className="mt-1 text-sm text-muted">Filter by area, then open any project for the full write-up.</p>
        <div className="mt-6">
          <ProjectBrowser projects={projects} />
        </div>
      </div>
    </Section>
  );
}
