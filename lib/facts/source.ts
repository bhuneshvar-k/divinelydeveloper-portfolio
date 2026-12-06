/**
 * Single source of truth for everything the site says about me.
 * The page sections render from it and the in-browser Postgres is seeded from it,
 * so the two can never drift. Compensation and job-search status are left out on purpose.
 */

export const SITE_URL = "https://bhuneshvar.vercel.app";

export interface LinkFact {
  label: string;
  url: string;
}

export interface RoleFact {
  id: string;
  company: string;
  title: string;
  kind: "employment" | "freelance";
  startDate: string;
  endDate: string | null;
  location: string;
  highlights: string[];
}

export interface ProjectFact {
  slug: string;
  title: string;
  kind: string;
  status: "live" | "in-development" | "shipped";
  startedYear: number;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links: LinkFact[];
}

export interface MetricFact {
  subject: string;
  claim: string;
  value: number;
  unit: string;
  source: string;
}

export interface SkillFact {
  name: string;
  category: "language" | "data" | "architecture" | "delivery" | "ai";
  evidence: string;
}

export interface EducationFact {
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
  place: string;
}

export const profile = {
  name: "Bhuneshvar",
  role: "Full-stack engineer",
  headline: "I build products end to end, from Postgres schema to production.",
  summary:
    "Sr. SDE 1 at GoComet. I design the data model, the API and the interface, then ship and run them. I work mostly in TypeScript, Ruby on Rails and PostgreSQL, and I build AI into products where it earns its place.",
  location: "Bengaluru, India",
  email: "bhuneshvar.dev@gmail.com",
};

export const links: LinkFact[] = [
  { label: "GitHub", url: "https://github.com/bhuneshvar-k" },
  { label: "LinkedIn", url: "https://linkedin.com/in/bhuneshvar" },
];

export const roles: RoleFact[] = [
  {
    id: "gocomet-sr-sde1",
    company: "GoComet",
    title: "Sr. SDE 1, Full Stack",
    kind: "employment",
    startDate: "2026-03-01",
    endDate: null,
    location: "Bengaluru",
    highlights: [
      "Architected GoOrders from scratch: system design, PostgreSQL schemas, microservice boundaries and API contracts. It handles around 8 lakh daily traffic.",
      "Lead architecture and full-stack development of GoSku, a new product in development.",
      "Cut latency on a critical API by 78%, working across Next.js, Redux, Ruby on Rails, GraphQL, PostgreSQL, ClickHouse and MongoDB.",
    ],
  },
  {
    id: "gocomet-fullstack-intern",
    company: "GoComet",
    title: "Full-Stack Intern",
    kind: "employment",
    startDate: "2025-10-01",
    endDate: "2026-03-01",
    location: "Bengaluru",
    highlights: ["Moved from frontend into Rails backend ownership and was promoted to Sr. SDE 1."],
  },
  {
    id: "gocomet-frontend-intern",
    company: "GoComet",
    title: "Frontend Intern",
    kind: "employment",
    startDate: "2025-03-01",
    endDate: "2025-10-01",
    location: "Bengaluru",
    highlights: ["Joined the freight and logistics SaaS team on the Next.js frontend and was promoted within seven months."],
  },
  {
    id: "insur-hotels-freelance",
    company: "Insur Hotels",
    title: "Freelance Full-Stack Developer",
    kind: "freelance",
    startDate: "2024-09-01",
    endDate: "2024-11-01",
    location: "Remote",
    highlights: ["Delivered the hotel booking platform end to end."],
  },
  {
    id: "cosmos-infotech",
    company: "Cosmos Infotech",
    title: "Freelance Web Developer (client: Shailung Polyclinic, Nepal)",
    kind: "freelance",
    startDate: "2024-04-01",
    endDate: "2024-09-01",
    location: "Remote",
    highlights: ["Shipped an appointment and medical-report platform for a clinic in Nepal."],
  },
];

export const projects: ProjectFact[] = [
  {
    slug: "prvaha",
    title: "Prvaha",
    kind: "Founder · Healthcare SaaS",
    status: "live",
    startedYear: 2024,
    period: "Dec 2024 – present",
    summary:
      "A multi-tenant platform for clinics, with an AI agent, video consultations, payments and geospatial search. Built and run as a solo founder.",
    highlights: [
      "PostgreSQL schema-per-tenant isolation, with pessimistic locking for appointment booking",
      "PostGIS-backed search for nearby providers",
      "LiveKit video calls, Razorpay payments, dbt analytics models",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "PostGIS", "LiveKit", "Razorpay", "dbt"],
    links: [{ label: "prvaha.com", url: "https://prvaha.com" }],
  },
  {
    slug: "tributary",
    title: "Tributary",
    kind: "Open-source CLI · Go",
    status: "shipped",
    startedYear: 2026,
    period: "2026",
    summary:
      "Creates and syncs referentially consistent Postgres subsets. It walks real and declared foreign keys, computes the closure of rows that must travel together and loads them into a target database.",
    highlights: [
      "11 releases, distributed through a Homebrew tap",
      "Resumable syncs with checkpoints, and upsert mode so re-runs are safe",
      "Natural-language mode that plans a subset from a plain-English request",
    ],
    tech: ["Go", "PostgreSQL", "CLI", "Homebrew"],
    links: [
      { label: "Docs", url: "https://tributary.mintlify.site/" },
      { label: "Homebrew tap", url: "https://github.com/bhuneshvar-k/homebrew-tap" },
    ],
  },
  {
    slug: "cardwise",
    title: "Cardwise",
    kind: "Offline-first PWA",
    status: "live",
    startedYear: 2026,
    period: "Nov 2026",
    summary:
      "Tells you which credit or debit card earns the most for a purchase in India, accounting for caps, exclusions, UPI rules and fuel surcharge waivers.",
    highlights: [
      "Rewards engine in its own package with a Zod rule schema, no UI or I/O",
      "Cards and spends stay in the browser; sign-in is optional and only syncs",
      "Nightly import jobs on pg-boss, end-to-end tests in Playwright",
    ],
    tech: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "pg-boss", "Playwright"],
    links: [
      { label: "Live app", url: "https://cardwise.prvaha.com" },
      { label: "Source", url: "https://github.com/bhuneshvar-k/cardwise" },
    ],
  },
  {
    slug: "insur-hotels",
    title: "Insur Hotels",
    kind: "Freelance · Booking platform",
    status: "live",
    startedYear: 2024,
    period: "Sep – Nov 2024",
    summary: "A booking platform for four hotel properties, built for a remote client and still live.",
    highlights: ["Full-stack build on Next.js with MongoDB", "Deployed on AWS with Docker and a CI/CD pipeline"],
    tech: ["Next.js", "TypeScript", "MongoDB", "AWS", "Docker"],
    links: [{ label: "insurhotels.com", url: "https://insurhotels.com" }],
  },
];

export const metrics: MetricFact[] = [
  {
    subject: "GoOrders",
    claim: "GoOrders handles around 8 lakh daily traffic",
    value: 800000,
    unit: "daily traffic",
    source: "self-reported, GoComet role",
  },
  {
    subject: "GoComet critical API",
    claim: "Cut latency on a critical API",
    value: 78,
    unit: "percent",
    source: "self-reported, GoComet role",
  },
  {
    subject: "Career",
    claim: "Promotions within 12 months, frontend intern to Sr. SDE 1",
    value: 2,
    unit: "promotions",
    source: "self-reported, GoComet role",
  },
  {
    subject: "Tributary",
    claim: "Tagged releases of the Tributary CLI",
    value: 11,
    unit: "releases",
    source: "https://github.com/bhuneshvar-k/tributary-go/releases",
  },
  {
    subject: "Independent work",
    claim: "Independent products shipped: Prvaha, Tributary, Cardwise",
    value: 3,
    unit: "products",
    source: "https://github.com/bhuneshvar-k and prvaha.com",
  },
];


export const skills: SkillFact[] = [
  { name: "TypeScript", category: "language", evidence: "Prvaha, Cardwise, GoComet frontend" },
  { name: "Node.js", category: "language", evidence: "Prvaha API, Cardwise" },
  { name: "NestJS", category: "language", evidence: "Prvaha API" },
  { name: "Ruby on Rails", category: "language", evidence: "GoComet backend ownership" },
  { name: "Next.js", category: "language", evidence: "Prvaha, Cardwise, Insur Hotels, GoComet" },
  { name: "React", category: "language", evidence: "GoComet frontend, Prvaha, Cardwise" },
  { name: "Go", category: "language", evidence: "Tributary" },
  { name: "Python", category: "language", evidence: "Prvaha dbt models" },
  { name: "PostgreSQL", category: "data", evidence: "Prvaha schema-per-tenant, Tributary, Cardwise, GoOrders schemas" },
  { name: "PostGIS", category: "data", evidence: "Prvaha geospatial search" },
  { name: "ClickHouse", category: "data", evidence: "GoComet" },
  { name: "MongoDB", category: "data", evidence: "GoComet, Insur Hotels" },
  { name: "Redis", category: "data", evidence: "Prvaha" },
  { name: "BullMQ", category: "data", evidence: "Prvaha" },
  { name: "pg-boss", category: "data", evidence: "Cardwise job worker" },
  { name: "dbt", category: "data", evidence: "Prvaha analytics models" },
  { name: "REST", category: "architecture", evidence: "Prvaha, GoComet" },
  { name: "GraphQL", category: "architecture", evidence: "GoComet" },
  { name: "Multi-tenant SaaS", category: "architecture", evidence: "Prvaha, GoComet" },
  { name: "OpenFGA / RBAC", category: "architecture", evidence: "Prvaha HR" },
  { name: "AWS", category: "delivery", evidence: "Insur Hotels" },
  { name: "Docker", category: "delivery", evidence: "Insur Hotels" },
  { name: "GitHub Actions", category: "delivery", evidence: "Prvaha" },
  { name: "Jenkins", category: "delivery", evidence: "Prvaha (earlier CI)" },
  { name: "Vercel", category: "delivery", evidence: "this site, Cardwise" },
  { name: "Sentry", category: "delivery", evidence: "Cardwise" },
  { name: "Playwright", category: "delivery", evidence: "Cardwise end-to-end tests" },
  { name: "Turborepo", category: "delivery", evidence: "Prvaha monorepo" },
  { name: "Claude Code", category: "ai", evidence: "Prvaha, Tributary, Cardwise, this site" },
  { name: "LLM-backed product features", category: "ai", evidence: "Prvaha AI agent, Tributary natural-language mode, this site" },
];

export const education: EducationFact[] = [
  {
    institution: "Lovely Professional University",
    degree: "B.Tech in Computer Science",
    startYear: 2022,
    endYear: 2026,
    place: "Phagwara, Punjab",
  },
];
