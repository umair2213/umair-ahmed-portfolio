import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { ScrambleTitle } from "./ScrambleTitle";

export function Section({
  id,
  eyebrow,
  headline,
  title,
  raised = false,
  children,
}: {
  id: string;
  eyebrow: string;
  headline?: string;
  title: string;
  /** Gives the section a slightly different background depth, to separate it from its neighbours. */
  raised?: boolean;
  children: ReactNode;
}) {
  const section = (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        {headline && (
          <p className="mt-5 text-xl font-bold uppercase tracking-[0.2em] text-ink sm:text-2xl">
            {headline}
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-accent" />
          </p>
        )}
        <ScrambleTitle id={`${id}-title`} text={title} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl" />
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );

  // Full-bleed band behind the section; the section itself stays at max-w-6xl.
  return raised ? <div className="bg-band">{section}</div> : section;
}
