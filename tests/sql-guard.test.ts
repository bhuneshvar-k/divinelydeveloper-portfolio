import { describe, expect, test } from "vitest";
import { guardSelect, MAX_ROWS } from "@/lib/ask/sql-guard";

describe("guardSelect", () => {
  test("accepts a plain select and wraps it in a row limit", () => {
    const result = guardSelect("SELECT company, title FROM roles ORDER BY start_date DESC");
    expect(result).toEqual({
      ok: true,
      sql: `SELECT * FROM (SELECT company, title FROM roles ORDER BY start_date DESC) AS q LIMIT ${MAX_ROWS}`,
    });
  });

  test("accepts a CTE and strips one trailing semicolon", () => {
    const result = guardSelect("WITH a AS (SELECT 1 AS n) SELECT n FROM a;");
    expect(result.ok).toBe(true);
  });

  test.each([
    ["DROP TABLE roles", "must start with SELECT"],
    ["SELECT 1; DROP TABLE roles", "single statement"],
    ["SELECT 1 -- comment", "comments"],
    ["SELECT /* x */ 1", "comments"],
    ["DELETE FROM roles", "must start with SELECT"],
    ["SELECT * FROM roles; SELECT 2", "single statement"],
    ["SELECT pg_sleep(10)", "not allowed"],
    ["SELECT current_setting('x')", "not allowed"],
    ["SELECT * FROM pg_catalog.pg_tables", "not allowed"],
    ["SELECT * FROM information_schema.tables", "not allowed"],
    ["WITH x AS (DELETE FROM roles RETURNING *) SELECT * FROM x", "not allowed"],
    ["SELECT lo_import('/etc/passwd')", "not allowed"],
    ["SELECT * FROM roles FOR UPDATE", "not allowed"],
    ["", "empty"],
  ])("rejects %s", (sql, reason) => {
    const result = guardSelect(sql);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain(reason);
  });

  test("does not reject forbidden words that only appear inside string literals", () => {
    const result = guardSelect("SELECT company FROM roles WHERE summary ILIKE '%update%'");
    expect(result.ok).toBe(true);
  });

  test("rejects statements longer than the limit", () => {
    const result = guardSelect(`SELECT ${"a,".repeat(400)}1`);
    expect(result.ok).toBe(false);
  });
});
