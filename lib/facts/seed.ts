import { education, links, metrics, profile, projects, roles, skills } from "./source";

/** Schema shown to the model and executed in the visitor's browser. Keep comments short: they are part of the prompt. */
export const SCHEMA_SQL = `
CREATE TABLE profile (key text PRIMARY KEY, value text NOT NULL); -- keys: name, role, headline, summary, location, email
CREATE TABLE links (label text NOT NULL, url text NOT NULL);
CREATE TABLE roles (
  id text PRIMARY KEY,
  company text NOT NULL,
  title text NOT NULL,
  kind text NOT NULL,          -- 'employment' | 'freelance'
  start_date date NOT NULL,
  end_date date,               -- NULL means current
  location text NOT NULL
);
CREATE TABLE projects (
  slug text PRIMARY KEY,
  title text NOT NULL,
  kind text NOT NULL,
  status text NOT NULL,        -- 'live' | 'in-development' | 'shipped'
  started_year int NOT NULL,
  period text NOT NULL,
  summary text NOT NULL,
  url text
);
CREATE TABLE project_tech (project_slug text NOT NULL REFERENCES projects(slug), tech text NOT NULL);
CREATE TABLE highlights (ref text NOT NULL, text text NOT NULL); -- ref is 'project:<slug>' or 'role:<id>'
CREATE TABLE metrics (
  id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  subject text NOT NULL,
  claim text NOT NULL,
  value numeric NOT NULL,
  unit text NOT NULL,
  source text NOT NULL         -- where the number comes from
);
CREATE TABLE skills (
  name text PRIMARY KEY,
  category text NOT NULL,      -- 'language' | 'data' | 'architecture' | 'delivery' | 'ai'
  evidence text NOT NULL       -- where it was used, or 'self-reported'
);
CREATE TABLE education (institution text NOT NULL, degree text NOT NULL, start_year int NOT NULL, end_year int NOT NULL, place text NOT NULL);
`;

const quote = (value: string): string => `'${value.replace(/'/g, "''")}'`;
const nullable = (value: string | null): string => (value === null ? "NULL" : quote(value));

function insert(table: string, columns: string, rows: ReadonlyArray<ReadonlyArray<string | number>>): string {
  if (rows.length === 0) return "";
  const values = rows.map((row) => `(${row.join(", ")})`).join(",\n");
  return `INSERT INTO ${table} (${columns}) VALUES\n${values};\n`;
}

export function buildSeedSql(): string {
  const statements = [
    insert("profile", "key, value", Object.entries(profile).map(([k, v]) => [quote(k), quote(v)])),
    insert("links", "label, url", links.map((l) => [quote(l.label), quote(l.url)])),
    insert(
      "roles",
      "id, company, title, kind, start_date, end_date, location",
      roles.map((r) => [
        quote(r.id),
        quote(r.company),
        quote(r.title),
        quote(r.kind),
        quote(r.startDate),
        nullable(r.endDate),
        quote(r.location),
      ]),
    ),
    insert(
      "projects",
      "slug, title, kind, status, started_year, period, summary, url",
      projects.map((p) => [
        quote(p.slug),
        quote(p.title),
        quote(p.kind),
        quote(p.status),
        p.startedYear,
        quote(p.period),
        quote(p.summary),
        nullable(p.links[0]?.url ?? null),
      ]),
    ),
    insert(
      "project_tech",
      "project_slug, tech",
      projects.flatMap((p) => p.tech.map((t) => [quote(p.slug), quote(t)])),
    ),
    insert("highlights", "ref, text", [
      ...projects.flatMap((p) => p.highlights.map((h) => [quote(`project:${p.slug}`), quote(h)])),
      ...roles.flatMap((r) => r.highlights.map((h) => [quote(`role:${r.id}`), quote(h)])),
    ]),
    insert(
      "metrics",
      "subject, claim, value, unit, source",
      metrics.map((m) => [quote(m.subject), quote(m.claim), m.value, quote(m.unit), quote(m.source)]),
    ),
    insert("skills", "name, category, evidence", skills.map((s) => [quote(s.name), quote(s.category), quote(s.evidence)])),
    insert(
      "education",
      "institution, degree, start_year, end_year, place",
      education.map((e) => [quote(e.institution), quote(e.degree), e.startYear, e.endYear, quote(e.place)]),
    ),
  ];
  return statements.join("\n");
}
