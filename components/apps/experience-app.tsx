import { education, experience } from "@/lib/data";

export function ExperienceApp() {
  return (
    <div className="p-5">
      <ol className="space-y-6">
        {experience.map((role) => (
          <li key={`${role.company}-${role.period}`}>
            <p className="font-mono text-xs text-muted">
              {role.period} · {role.location}
            </p>
            <h2 className="mt-1 font-semibold">
              {role.title} <span className="font-normal text-muted">· {role.company}</span>
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-line pt-5">
        <p className="font-mono text-xs text-muted">
          {education.period} · {education.place}
        </p>
        <h2 className="mt-1 font-semibold">{education.degree}</h2>
        <p className="text-sm text-muted">{education.school}</p>
      </div>
    </div>
  );
}
