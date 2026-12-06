import { skills } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Deep in Postgres, comfortable across the stack.">
      <dl className="space-y-6">
        {skills.map((group, index) => (
          <Reveal key={group.label} delay={index * 0.04} className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-8">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
