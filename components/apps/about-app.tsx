import { education, profile } from "@/lib/data";

export function AboutApp() {
  return (
    <article className="grid gap-8 p-8 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="label">About me</p>
        <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-tight">{profile.name}</h1>
        <p className="mt-1 text-sm text-muted">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-6 max-w-prose leading-relaxed">{profile.summary}</p>
        <p className="mt-4 max-w-prose leading-relaxed text-muted">
          I like owning a product from the first schema to the pager: the data model, the API, the interface and the
          operations around them. Postgres is where I am strongest; I reach for AI where it earns its place and show my
          working when I do.
        </p>
      </div>
      <dl className="min-w-48 space-y-5 border-l border-line pl-6 text-sm">
        <div>
          <dt className="label">Based in</dt>
          <dd className="mt-1">{profile.location}</dd>
        </div>
        <div>
          <dt className="label">Education</dt>
          <dd className="mt-1">{education.degree}</dd>
          <dd className="text-muted">
            {education.school}, {education.period}
          </dd>
        </div>
        <div>
          <dt className="label">Languages</dt>
          <dd className="mt-1">English, Hindi</dd>
        </div>
      </dl>
    </article>
  );
}
