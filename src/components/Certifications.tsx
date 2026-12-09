import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certifications } from "@/data/experience";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Verified credentials">
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {certifications.map((c, i) => (
          <li key={c.href}>
            <Reveal className="h-full" delay={i * 0.08}>
              <TiltCard>
                <article className="lift flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Award size={18} aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <ShieldCheck size={14} aria-hidden="true" /> Verifiable online
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  <div className="mt-auto pt-6">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify credential: ${c.title}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-all duration-300 hover:border-accent hover:text-accent active:scale-[0.97]"
                    >
                      Verify credential <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
