import { ArrowUpRight, PenLine } from "lucide-react";
import { writing } from "@/data/experience";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Credentials() {
  const { featured, secondary } = writing;
  return (
    <Section id="writing" eyebrow="Writing" title="Technical writing" raised>
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <a href={featured.href} target="_blank" rel="noopener noreferrer" className="lift group block h-full rounded-2xl border border-line bg-surface p-7">
            <p className="flex items-center gap-2 font-mono text-xs text-accent"><PenLine size={14} aria-hidden="true" /> Featured · {featured.platform}</p>
            <p className="mt-3 text-xl font-semibold leading-snug">{featured.title}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium transition-colors group-hover:text-accent">
              Read article <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <a href={secondary.href} target="_blank" rel="noopener noreferrer" className="lift group flex h-full items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-7">
            <span>
              <span className="block font-mono text-xs text-muted">{secondary.platform}</span>
              <span className="mt-3 block text-xl font-semibold leading-snug">{secondary.title}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-accent" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
