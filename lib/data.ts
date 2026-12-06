export const SITE_URL = "https://bhuneshvar.vercel.app";

export interface Link {
  label: string;
  href: string;
}

export const profile = {
  name: "Bhuneshvar",
  role: "Full-stack engineer",
  headline: "I build products end to end, from Postgres schema to production.",
  summary:
    "Sr. SDE 1 at GoComet. I design the data model, the API and the interface, then ship and run them. I work mostly in TypeScript, Ruby on Rails and PostgreSQL, and I build AI into products where it earns its place.",
  location: "Bengaluru, India",
  email: "bhuneshvar.dev@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/bhuneshvar-k" },
    { label: "LinkedIn", href: "https://linkedin.com/in/bhuneshvar" },
  ] satisfies Link[],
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

export interface Project {
  title: string;
  kind: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: Link[];
}

export const projects: Project[] = [
  {
    title: "Prvaha",
    kind: "Founder · Healthcare SaaS",
    period: "Dec 2024 – present",
    description:
      "A multi-tenant platform for clinics, with an AI agent, video consultations, payments and geospatial search. Built and run as a solo founder.",
    highlights: [
      "PostgreSQL schema-per-tenant isolation, with pessimistic locking for appointment booking",
      "PostGIS-backed search for nearby providers",
      "LiveKit video calls, Razorpay payments, dbt analytics models",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "PostGIS", "LiveKit", "Razorpay", "dbt"],
    links: [{ label: "prvaha.com", href: "https://prvaha.com" }],
  },
  {
    title: "Tributary",
    kind: "Open-source CLI · Go",
    period: "2026",
    description:
      "Creates and syncs referentially consistent Postgres subsets. It walks real and declared foreign keys, computes the closure of rows that must travel together and loads them into a target database.",
    highlights: [
      "11 releases, distributed through a Homebrew tap",
      "Resumable syncs with checkpoints, and upsert mode so re-runs are safe",
      "Natural-language mode that plans a subset from a plain-English request",
    ],
    stack: ["Go", "PostgreSQL", "CLI", "Homebrew"],
    links: [
      { label: "Docs", href: "https://tributary.mintlify.site/" },
      { label: "Homebrew tap", href: "https://github.com/bhuneshvar-k/homebrew-tap" },
    ],
  },
  {
    title: "Cardwise",
    kind: "Offline-first PWA",
    period: "Nov 2026",
    description:
      "Tells you which credit or debit card earns the most for a purchase in India, accounting for caps, exclusions, UPI rules and fuel surcharge waivers.",
    highlights: [
      "Rewards engine in its own package with a Zod rule schema, no UI or I/O",
      "Cards and spends stay in the browser; sign-in is optional and only syncs",
      "Nightly import jobs on pg-boss, end-to-end tests in Playwright",
    ],
    stack: ["Next.js 16", "TypeScript", "Drizzle", "PostgreSQL", "pg-boss", "Playwright"],
    links: [
      { label: "Live app", href: "https://cardwise.prvaha.com" },
      { label: "Source", href: "https://github.com/bhuneshvar-k/cardwise" },
    ],
  },
  {
    title: "Insur Hotels",
    kind: "Freelance · Booking platform",
    period: "Sep – Nov 2024",
    description:
      "A booking platform for four hotel properties, built for a remote client and still live.",
    highlights: [
      "Full-stack build on Next.js with MongoDB",
      "Deployed on AWS with Docker and a CI/CD pipeline",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "AWS", "Docker"],
    links: [{ label: "insurhotels.com", href: "https://insurhotels.com" }],
  },
];

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  points: string[];
}

export const experience: Role[] = [
  {
    company: "GoComet",
    title: "Sr. SDE 1, Full Stack",
    period: "Mar 2026 – present",
    location: "Bengaluru",
    points: [
      "Architected GoOrders from scratch: system design, PostgreSQL schemas, microservice boundaries and API contracts. It serves around 8 lakh daily requests.",
      "Lead architecture and full-stack development of GoSku, a new product in development.",
      "Cut latency on a critical API by 78%, working across Next.js, Redux, Ruby on Rails, GraphQL, PostgreSQL, ClickHouse and MongoDB.",
    ],
  },
  {
    company: "GoComet",
    title: "Full-Stack Intern",
    period: "Oct 2025 – Mar 2026",
    location: "Bengaluru",
    points: ["Moved from frontend into Rails backend ownership and was promoted to Sr. SDE 1."],
  },
  {
    company: "GoComet",
    title: "Frontend Intern",
    period: "Mar 2025 – Oct 2025",
    location: "Bengaluru",
    points: ["Joined the freight and logistics SaaS team on the Next.js frontend and was promoted within seven months."],
  },
  {
    company: "Freelance",
    title: "Full-Stack Developer, Insur Hotels",
    period: "Sep 2024 – Nov 2024",
    location: "Remote",
    points: ["Delivered the hotel booking platform end to end."],
  },
  {
    company: "Cosmos Infotech",
    title: "Web Developer, Shailung Polyclinic",
    period: "Apr 2024 – Sep 2024",
    location: "Remote",
    points: ["Shipped an appointment and medical-report platform for a clinic in Nepal."],
  },
];

export const education = {
  school: "Lovely Professional University",
  degree: "B.Tech in Computer Science",
  period: "2022 – 2026",
  place: "Phagwara, Punjab",
};

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: "Languages and frameworks",
    items: ["TypeScript", "Node.js", "NestJS", "Ruby on Rails", "Next.js", "React", "Go", "Python"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "PostGIS", "ClickHouse", "MongoDB", "Redis", "BullMQ", "pg-boss", "dbt"],
  },
  {
    label: "APIs and architecture",
    items: ["REST", "GraphQL", "Multi-tenant SaaS", "Microservices", "OpenFGA / RBAC"],
  },
  {
    label: "Delivery",
    items: ["AWS", "Docker", "GitHub Actions", "Jenkins", "Vercel", "Sentry", "Playwright", "Turborepo"],
  },
  {
    label: "AI tooling",
    items: ["Claude Code", "MCP", "LLM-backed product features"],
  },
];
