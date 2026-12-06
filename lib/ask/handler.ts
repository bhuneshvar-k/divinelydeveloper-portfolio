import { guardSelect } from "./sql-guard";

export const MIN_QUESTION_LENGTH = 3;
export const MAX_QUESTION_LENGTH = 200;

export interface ModelAnswer {
  sql: string | null;
  refusal: string | null;
}

export interface AskDeps {
  generate: (question: string) => Promise<ModelAnswer>;
}

export type AskErrorCode = "invalid_question" | "refused" | "unsafe_sql" | "unavailable";

export type AskResult =
  | { ok: true; sql: string }
  | { ok: false; code: AskErrorCode; message: string };

const fail = (code: AskErrorCode, message: string): AskResult => ({ ok: false, code, message });

/** Turns a visitor's question into a vetted SELECT. The model's output is never trusted until it passes the guard. */
export async function ask(question: string, deps: AskDeps): Promise<AskResult> {
  const trimmed = question.trim();
  if (trimmed.length < MIN_QUESTION_LENGTH || trimmed.length > MAX_QUESTION_LENGTH) {
    return fail("invalid_question", `Ask in ${MIN_QUESTION_LENGTH} to ${MAX_QUESTION_LENGTH} characters.`);
  }

  let answer: ModelAnswer;
  try {
    answer = await deps.generate(trimmed);
  } catch (error) {
    console.error("[ask] model call failed:", error instanceof Error ? error.message : "unknown error");
    return fail("unavailable", "The AI is unavailable right now. The suggested questions still work.");
  }

  if (answer.sql === null || answer.sql.trim() === "") {
    return fail("refused", answer.refusal?.trim() || "I can only answer questions about Bhuneshvar's work.");
  }

  const guarded = guardSelect(answer.sql);
  if (!guarded.ok) {
    return fail("unsafe_sql", "I could not turn that into a safe query. Try rephrasing it.");
  }

  return { ok: true, sql: answer.sql.trim().replace(/;\s*$/, "") };
}
