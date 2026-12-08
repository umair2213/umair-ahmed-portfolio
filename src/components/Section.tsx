import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  headline,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  headline?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        {headline && (
          <p className="mt-5 text-xl font-bold uppercase tracking-[0.2em] text-ink sm:text-2xl">
            {headline}
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-accent" />
          </p>
        )}
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
