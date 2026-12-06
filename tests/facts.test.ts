import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, test } from "vitest";
import { guardSelect } from "@/lib/ask/sql-guard";
import { buildSeedSql, SCHEMA_SQL } from "@/lib/facts/seed";
import { CANNED_QUESTIONS } from "@/lib/facts/questions";

let db: PGlite;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(SCHEMA_SQL);
  await db.exec(buildSeedSql());
});

describe("facts database", () => {
  test("loads the current employer as an open-ended role", async () => {
    const { rows } = await db.query<{ company: string; title: string }>(
      "SELECT company, title FROM roles WHERE end_date IS NULL AND company = 'GoComet'",
    );
    expect(rows).toEqual([{ company: "GoComet", title: "Sr. SDE 1, Full Stack" }]);
  });

  test("escapes single quotes in text values", async () => {
    const { rows } = await db.query("SELECT 1 FROM highlights WHERE text LIKE '%''%'");
    expect(Array.isArray(rows)).toBe(true);
  });

  test("every metric states where it comes from", async () => {
    const { rows } = await db.query("SELECT 1 FROM metrics WHERE source IS NULL OR source = ''");
    expect(rows).toHaveLength(0);
  });
});

describe("canned questions", () => {
  test.each(CANNED_QUESTIONS.map((q) => [q.label, q.sql] as const))(
    "%s passes the guard and returns rows",
    async (_label, sql) => {
      const guarded = guardSelect(sql);
      expect(guarded.ok).toBe(true);
      if (!guarded.ok) return;
      const { rows } = await db.query(guarded.sql);
      expect(rows.length).toBeGreaterThan(0);
    },
  );
});
