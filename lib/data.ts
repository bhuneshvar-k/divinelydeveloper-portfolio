import * as facts from "./facts/source";

/** View models for the static sections, derived from the same facts the in-browser database is seeded with. */

export const SITE_URL = facts.SITE_URL;

export interface Link {
  label: string;
  href: string;
}

const toLink = (link: facts.LinkFact): Link => ({ label: link.label, href: link.url });

export const profile = {
  ...facts.profile,
  links: facts.links.map(toLink),
};

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "8 lakh", label: "daily traffic on GoOrders, which I architected from scratch" },
  { value: "78%", label: "cut in latency on a critical API" },
  { value: "2", label: "promotions in 12 months, frontend intern to Sr. SDE 1" },
  { value: "3", label: "independent products shipped: Prvaha, Tributary, Cardwise" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const formatMonth = (iso: string): string => {
  const [year, month] = iso.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

const formatPeriod = (start: string, end: string | null): string =>
  `${formatMonth(start)} – ${end === null ? "present" : formatMonth(end)}`;

export interface Project {
  title: string;
  kind: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: Link[];
}

export const projects: Project[] = facts.projects.map((p) => ({
  title: p.title,
  kind: p.kind,
  period: p.period,
  description: p.summary,
  highlights: p.highlights,
  stack: p.tech,
  links: p.links.map(toLink),
}));

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  points: string[];
}

export const experience: Role[] = facts.roles.map((r) => ({
  company: r.company,
  title: r.title,
  period: formatPeriod(r.startDate, r.endDate),
  location: r.location,
  points: r.highlights,
}));

const [school] = facts.education;

export const education = {
  school: school.institution,
  degree: school.degree,
  period: `${school.startYear} – ${school.endYear}`,
  place: school.place,
};

export interface SkillGroup {
  label: string;
  items: string[];
}

const CATEGORY_LABELS: Record<facts.SkillFact["category"], string> = {
  language: "Languages and frameworks",
  data: "Data",
  architecture: "APIs and architecture",
  delivery: "Delivery",
  ai: "AI tooling",
};

export const skills: SkillGroup[] = (Object.keys(CATEGORY_LABELS) as facts.SkillFact["category"][]).map((category) => ({
  label: CATEGORY_LABELS[category],
  items: facts.skills.filter((s) => s.category === category).map((s) => s.name),
}));
