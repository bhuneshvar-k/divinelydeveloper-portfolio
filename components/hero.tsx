import { profile, stats } from "@/lib/data";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section id="top" className="pb-20 pt-20 md:pb-28 md:pt-32">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {profile.role} · {profile.location}
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Get in touch
          </a>
          <a
            href="#ask"
            className="rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-muted"
          >
            Query my résumé
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface p-5">
              <dt className="text-2xl font-semibold tracking-tight text-accent md:text-3xl">{stat.value}</dt>
              <dd className="mt-2 text-sm leading-snug text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
