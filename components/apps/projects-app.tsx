"use client";

import { useState } from "react";
import { projects } from "@/lib/data";

export function ProjectsApp() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  return (
    <div className="grid h-full content-start md:grid-cols-[180px_1fr]">
      <ul className="flex gap-1 overflow-x-auto border-b border-line p-2 md:block md:space-y-1 md:border-b-0 md:border-r" aria-label="Projects">
        {projects.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => setSelected(index)}
              aria-current={index === selected}
              className={`w-full whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                index === selected ? "bg-accent/15 text-accent" : "text-muted hover:bg-text/5 hover:text-text"
              }`}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
      <article className="overflow-auto p-5">
        <p className="font-mono text-xs text-muted">
          {project.kind} · {project.period}
        </p>
        <h2 className="mt-2 font-serif text-2xl tracking-tight">{project.title}</h2>
        <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
              {link.label} ↗
            </a>
          ))}
        </div>
      </article>
    </div>
  );
}
