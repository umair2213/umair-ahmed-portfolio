import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Practical AI engineering" raised>
      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold"><GraduationCap size={16} aria-hidden="true" /> Education</h3>
          {profile.education.map((e) => (
            <div key={e.school} className="mt-4">
              <p className="font-medium">{e.school}</p>
              <p className="text-sm text-muted">{e.degree}</p>
              <p className="mt-1 font-mono text-xs text-muted">{e.period}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
