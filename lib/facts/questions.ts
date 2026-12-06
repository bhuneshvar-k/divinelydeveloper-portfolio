export interface CannedQuestion {
  label: string;
  sql: string;
}

/** Hand-written queries behind the suggestion chips. They run locally and never call the model. */
export const CANNED_QUESTIONS: CannedQuestion[] = [
  {
    label: "Where do I work now?",
    sql: "SELECT company, title, start_date, location FROM roles WHERE end_date IS NULL ORDER BY start_date DESC",
  },
  {
    label: "What have I shipped?",
    sql: "SELECT title, kind, status, url FROM projects ORDER BY started_year DESC, title",
  },
  {
    label: "Show my Postgres work",
    sql: "SELECT 'project: ' || p.title AS where_used, p.summary AS detail FROM projects p WHERE p.slug IN (SELECT project_slug FROM project_tech WHERE tech IN ('PostgreSQL', 'PostGIS')) UNION ALL SELECT 'role: ' || r.company, h.text FROM highlights h JOIN roles r ON h.ref = 'role:' || r.id WHERE h.text ILIKE '%postgres%'",
  },
  {
    label: "Which numbers can you back up?",
    sql: "SELECT claim, value, unit, source FROM metrics ORDER BY id",
  },
  {
    label: "Career timeline",
    sql: "SELECT company, title, start_date, end_date FROM roles ORDER BY start_date DESC",
  },
  {
    label: "Skills with real evidence",
    sql: "SELECT name, category, evidence FROM skills WHERE evidence <> 'self-reported' ORDER BY category, name",
  },
  {
    label: "What does Tributary do?",
    sql: "SELECT p.summary AS description, h.text AS detail FROM projects p JOIN highlights h ON h.ref = 'project:' || p.slug WHERE p.slug = 'tributary'",
  },
];
