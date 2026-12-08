import { Award, ArrowUpRight, PenLine } from "lucide-react";
import { certifications, writing } from "@/data/experience";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Credentials() {
  const { featured, secondary } = writing;
  return (
    <Section id="credentials" eyebrow="Certifications & Writing" title="Learning and writing" raised>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Reveal>
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Award size={16} aria-hidden="true" /> Certifications</h3>
          </Reveal>
          <ul className="mt-4 space-y-3">
            {certifications.map((c, i) => (
              <li key={c.href}>
                <Reveal delay={0.05 + i * 0.07}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="lift group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4">
                    <span>
                      <span className="block font-medium">{c.title}</span>
                      <span className="block text-sm text-muted">{c.issuer}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted group-hover:text-accent">Verify <ArrowUpRight size={14} aria-hidden="true" /></span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Reveal delay={0.08}>
            <h3 className="flex items-center gap-2 text-sm font-semibold"><PenLine size={16} aria-hidden="true" /> Technical writing</h3>
            <a href={featured.href} target="_blank" rel="noopener noreferrer" className="lift group mt-4 block rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs text-accent">Featured · {featured.platform}</p>
              <p className="mt-2 text-lg font-semibold leading-snug">{featured.title}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium group-hover:text-accent">Read article <ArrowUpRight size={15} aria-hidden="true" /></span>
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <a href={secondary.href} target="_blank" rel="noopener noreferrer" className="lift group mt-3 flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4">
              <span>
                <span className="block font-mono text-xs text-muted">{secondary.platform}</span>
                <span className="block font-medium">{secondary.title}</span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-muted group-hover:text-accent" />
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
