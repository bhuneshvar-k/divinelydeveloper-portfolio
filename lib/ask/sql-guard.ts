export const MAX_ROWS = 50;
const MAX_SQL_LENGTH = 600;

export type GuardResult = { ok: true; sql: string } | { ok: false; reason: string };

const FORBIDDEN_WORDS = [
  "insert", "update", "delete", "drop", "alter", "create", "truncate", "grant", "revoke",
  "copy", "call", "execute", "vacuum", "set", "into", "listen", "notify", "begin", "commit",
  "rollback", "current_setting", "set_config", "generate_series", "information_schema",
];
const FORBIDDEN_PATTERN = new RegExp(`\\b(?:${FORBIDDEN_WORDS.join("|")})\\b|\\bpg_\\w+|\\blo_\\w+`, "i");

const fail = (reason: string): GuardResult => ({ ok: false, reason });

/** Replaces string literals so keywords inside them are not mistaken for SQL. */
const stripLiterals = (sql: string): string => sql.replace(/'(?:[^']|'')*'/g, "''");

/**
 * Accepts exactly one read-only SELECT (or WITH ... SELECT) and wraps it in a row limit.
 * Defence in depth only: the query also runs in the visitor's own browser against public data.
 */
export function guardSelect(input: string): GuardResult {
  const sql = input.trim().replace(/;\s*$/, "").trim();
  if (sql.length === 0) return fail("empty statement");
  if (sql.length > MAX_SQL_LENGTH) return fail(`statement is longer than ${MAX_SQL_LENGTH} characters`);

  const bare = stripLiterals(sql);
  if (bare.includes("--") || bare.includes("/*")) return fail("comments are not allowed");
  if (bare.includes(";")) return fail("single statement only");
  if (!/^(select|with)\b/i.test(bare)) return fail("must start with SELECT");

  const forbidden = bare.match(FORBIDDEN_PATTERN);
  if (forbidden) return fail(`not allowed: ${forbidden[0].toLowerCase()}`);

  return { ok: true, sql: `SELECT * FROM (${sql}) AS q LIMIT ${MAX_ROWS}` };
}
