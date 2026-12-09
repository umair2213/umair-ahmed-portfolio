import { experience } from "@/data/experience";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked" raised>
      <ol className="space-y-6">
        {experience.map((e, i) => (
          <li key={e.role + e.company}>
            <Reveal delay={i * 0.08}>
              <TiltCard>
                <div className="lift rounded-2xl border border-line bg-surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{e.role} <span className="font-normal text-muted">· {e.company}</span></h3>
                    <p className="font-mono text-xs text-muted">{e.period}</p>
                  </div>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
