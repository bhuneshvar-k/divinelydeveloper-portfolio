import { education, experience } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="From frontend intern to owning the backend in a year.">
      <ol className="space-y-10">
        {experience.map((role) => (
          <li key={`${role.company}-${role.period}`}>
            <Reveal className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-8">
              <div className="font-mono text-xs text-muted">
                <p>{role.period}</p>
                <p className="mt-1">{role.location}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {role.title} <span className="font-normal text-muted">· {role.company}</span>
                </h3>
                <ul className="mt-3 space-y-2 leading-relaxed text-muted">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-14 grid gap-2 border-t border-line pt-10 md:grid-cols-[200px_1fr] md:gap-8">
        <div className="font-mono text-xs text-muted">
          <p>{education.period}</p>
          <p className="mt-1">{education.place}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">{education.degree}</h3>
          <p className="mt-1 text-muted">{education.school}</p>
        </div>
      </Reveal>
    </Section>
  );
}
