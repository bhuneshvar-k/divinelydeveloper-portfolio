"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { onAskRun, takePendingAsk } from "@/lib/ask/bridge";
import { MAX_QUESTION_LENGTH } from "@/lib/ask/handler";
import { runQuery, type QueryResult } from "@/lib/facts/client-db";
import { CANNED_QUESTIONS } from "@/lib/facts/questions";
import { ResultsTable } from "./results-table";
import { Section } from "./section";

type Origin = "hand-written" | "AI-written";

interface Answer {
  question: string;
  sql: string;
  origin: Origin;
  result: QueryResult;
}

type Status = { kind: "idle" } | { kind: "loading"; step: string } | { kind: "error"; message: string };

interface AskResponse {
  ok: boolean;
  sql?: string;
  message?: string;
}

interface AskPanelProps {
  autoFocus?: boolean;
  showIntro?: boolean;
}

export function AskPanel({ autoFocus = false, showIntro = true }: AskPanelProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const busy = status.kind === "loading";

  async function execute(asked: string, sql: string, origin: Origin) {
    setStatus({ kind: "loading", step: "Running the query in your browser" });
    try {
      const result = await runQuery(sql);
      setAnswer({ question: asked, sql, origin, result });
      setStatus({ kind: "idle" });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "The query failed." });
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const asked = question.trim();
    if (asked.length === 0 || busy) return;

    setStatus({ kind: "loading", step: "Asking the model to write the SQL" });
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: asked }),
      });
      const body = (await response.json()) as AskResponse;
      if (!body.ok || !body.sql) {
        setStatus({ kind: "error", message: body.message ?? "No answer. Try one of the suggested questions." });
        return;
      }
      await execute(asked, body.sql, "AI-written");
    } catch {
      setStatus({ kind: "error", message: "Could not reach the AI. The suggested questions still work." });
    }
  }

  useEffect(() => {
    const run = (label: string) => {
      const item = CANNED_QUESTIONS.find((candidate) => candidate.label === label);
      if (!item) return;
      setQuestion(item.label);
      void execute(item.label, item.sql, "hand-written");
    };
    const pending = takePendingAsk();
    if (pending) run(pending);
    return onAskRun(run);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      {showIntro && (
        <p className="max-w-2xl leading-relaxed text-muted">
          Everything on this page also lives in a real Postgres running inside your browser. Ask in plain English: a model
          writes one SELECT, and you see exactly what ran and where each number comes from. Nothing here is generated prose.
        </p>
      )}

      <ul className={`${showIntro ? "mt-6" : ""} flex flex-wrap gap-2`} aria-label="Suggested questions">
        {CANNED_QUESTIONS.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setQuestion(item.label);
                void execute(item.label, item.sql, "hand-written");
              }}
              className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm transition-colors hover:border-accent disabled:opacity-50"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Ask a question about Bhuneshvar&apos;s work
        </label>
        <input
          id={inputId}
          ref={inputRef}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={MAX_QUESTION_LENGTH}
          placeholder="e.g. Which projects used PostGIS?"
          autoComplete="off"
          autoFocus={autoFocus}
          className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-3 font-mono text-sm outline-none placeholder:text-muted focus:border-accent"
        />
        <button
          type="submit"
          disabled={busy || question.trim().length === 0}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Ask
        </button>
      </form>

      <div aria-live="polite" className="mt-6">
        {status.kind === "loading" && <p className="font-mono text-sm text-muted">{status.step}…</p>}
        {status.kind === "error" && (
          <p role="alert" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm">
            {status.message}
          </p>
        )}
        {answer && status.kind !== "loading" && <AnswerCard answer={answer} />}
      </div>
    </div>
  );
}

export function AskConsole() {
  return (
    <Section id="ask" eyebrow="Ask my database" title="Don't skim a résumé. Query it.">
      <AskPanel />
    </Section>
  );
}

function AnswerCard({ answer }: { answer: Answer }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-surface">
      <header className="border-b border-line px-4 py-3">
        <p className="text-sm text-muted">You asked</p>
        <p className="mt-0.5 font-medium">{answer.question}</p>
      </header>
      <div className="border-b border-line bg-bg/60 px-4 py-3">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">{answer.origin} SQL</p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">{answer.sql}</pre>
      </div>
      <ResultsTable result={answer.result} />
      <footer className="border-t border-line px-4 py-2 font-mono text-xs text-muted">
        {answer.result.rows.length} {answer.result.rows.length === 1 ? "row" : "rows"} · {answer.result.elapsedMs} ms · ran in your browser
      </footer>
    </article>
  );
}
