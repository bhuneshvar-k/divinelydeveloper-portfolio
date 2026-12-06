"use client";

import { profile, stats } from "@/lib/data";
import { useOs } from "@/components/os/os-context";

export function HomeApp() {
  const { open } = useOs();
  return (
    <div className="p-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {profile.role} · {profile.location}
      </p>
      <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight">{profile.headline}</h1>
      <p className="mt-4 leading-relaxed text-muted">{profile.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => open("ask")}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          Query my résumé
        </button>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-muted"
        >
          Email me
        </a>
        {profile.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-muted"
          >
            {link.label} ↗
          </a>
        ))}
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface p-4">
            <dt className="text-xl font-semibold tracking-tight text-accent">{stat.value}</dt>
            <dd className="mt-1 text-xs leading-snug text-muted">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
