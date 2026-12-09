import { skills } from "@/data/experience";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" headline="TECHNICAL SKILLS" title="Technical toolkit">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((s, i) => (
          <Reveal key={s.category} delay={i * 0.08}>
            <TiltCard>
              <div className="lift h-full rounded-2xl border border-line bg-surface p-6">
                <h3 className="text-sm font-semibold">{s.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{item}</li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
