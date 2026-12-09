"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { withBasePath } from "@/lib/base-path";
import { TiltCard } from "./TiltCard";

// Filterable list of every project, with a detail dialog. Content comes only from the project data (repo-backed facts).
// The dialog traps focus, closes on Escape or backdrop click, locks page scroll, and returns focus to the trigger.

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const seen: ProjectCategory[] = [];
    for (const p of projects) if (!seen.includes(p.category)) seen.push(p.category);
    return seen;
  }, [projects]);

  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const active = projects.find((p) => p.slug === openSlug) ?? null;

  const open = useCallback((slug: string, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setOpenSlug(slug);
  }, []);
  const close = useCallback(() => {
    setOpenSlug(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => {
          const pressed = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                pressed ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface text-muted hover:border-accent hover:text-ink"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visible.map((p) => (
          <li key={p.slug}>
            <TiltCard radius="rounded-2xl">
              <article className="lift flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{p.category}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.problem}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
                  {p.tech.slice(0, 4).map((t) => (
                    <li key={t} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">{t}</li>
                  ))}
                  {p.tech.length > 4 && <li className="px-1 text-xs text-muted">+{p.tech.length - 4}</li>}
                </ul>
                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={(e) => open(p.slug, e.currentTarget)}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    View details <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </TiltCard>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && <ProjectModal key={active.slug} project={active} onClose={close} />}
      </AnimatePresence>
    </>
  );
}

function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep Tab inside the dialog.
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button, video[controls]"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const hasMedia = p.images.length > 0 || Boolean(p.video);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-surface p-6 shadow-lift sm:rounded-3xl sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-ink"
        >
          <X size={16} aria-hidden="true" />
        </button>

        <p className="pr-12 font-mono text-xs uppercase tracking-[0.14em] text-accent">{p.category}</p>
        <h3 id="project-dialog-title" className="mt-2 pr-12 text-2xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-3 font-medium text-ink">{p.problem}</p>
        <p className="mt-3 leading-relaxed text-muted">{p.overview}</p>

        {hasMedia && (
          <div className="mt-6 space-y-3">
            {p.video && (
              <video controls preload="none" playsInline poster={withBasePath(p.video.poster)} className="aspect-video w-full rounded-xl border border-line bg-black">
                <source src={withBasePath(p.video.src)} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            )}
            {p.images.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {p.images.map((img) => (
                  <div key={img.src} className="relative aspect-video overflow-hidden rounded-xl border border-line">
                    <Image src={withBasePath(img.src)} alt={img.alt} fill sizes="(max-width: 768px) 45vw, 300px" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <h4 className="mt-6 text-sm font-semibold">Implementation</h4>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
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

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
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
      </motion.div>
    </motion.div>
  );
}
