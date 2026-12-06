import { projects } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Projects() {
  return (
    <Section id="work" eyebrow="Selected work" title="Products I have shipped and still run.">
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.title}>
            <Reveal delay={index * 0.05} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                <p className="font-mono text-xs text-muted">
                  {project.kind} · {project.period}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
