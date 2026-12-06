import { skills as skillFacts } from "@/lib/facts/source";
import { skills as groups } from "@/lib/data";

const evidenceByName = new Map(skillFacts.map((skill) => [skill.name, skill.evidence]));

export function SkillsApp() {
  return (
    <div className="space-y-5 p-5">
      <p className="text-sm text-muted">Each skill shows where it was used. &ldquo;self-reported&rdquo; means no project here backs it yet.</p>
      {groups.map((group) => (
        <section key={group.label}>
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">{group.label}</h2>
          <ul className="mt-2 divide-y divide-line/60 rounded-xl border border-line">
            {group.items.map((item) => {
              const evidence = evidenceByName.get(item) ?? "";
              return (
                <li key={item} className="flex items-baseline justify-between gap-4 px-3 py-2 text-sm">
                  <span>{item}</span>
                  <span className={`text-right text-xs ${evidence === "self-reported" ? "text-muted/70" : "text-muted"}`}>{evidence}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
