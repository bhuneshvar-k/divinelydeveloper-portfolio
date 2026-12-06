import type { PGlite } from "@electric-sql/pglite";
import { guardSelect } from "@/lib/ask/sql-guard";
import { buildSeedSql, SCHEMA_SQL } from "./seed";

export interface QueryResult {
  columns: string[];
  rows: Array<Record<string, unknown>>;
  elapsedMs: number;
}

let database: Promise<PGlite> | null = null;

/** Boots Postgres (WASM) in the visitor's browser the first time it is needed. */
function getDatabase(): Promise<PGlite> {
  database ??= (async () => {
    const { PGlite: Engine } = await import("@electric-sql/pglite");
    const db = new Engine();
    await db.exec(SCHEMA_SQL);
    await db.exec(buildSeedSql());
    return db;
  })();
  database.catch(() => {
    database = null;
  });
  return database;
}

/** Re-validates every statement here, so a compromised server response still cannot run anything but a SELECT. */
export async function runQuery(sql: string): Promise<QueryResult> {
  const guarded = guardSelect(sql);
  if (!guarded.ok) throw new Error(guarded.reason);

  const db = await getDatabase();
  const started = performance.now();
  const result = await db.query<Record<string, unknown>>(guarded.sql);
  return {
    columns: result.fields.map((field) => field.name),
    rows: result.rows,
    elapsedMs: Math.round(performance.now() - started),
  };
}
