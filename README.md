# Bhuneshvar · Portfolio

<https://bhuneshvar.vercel.app>. Instead of a résumé page, the site embeds a real Postgres (PGlite, WASM) in the visitor's browser, seeded with the facts on the page. Visitors ask in plain English; a model (OpenRouter, `tencent/hy3`) writes one SELECT and the query runs locally, so every answer shows its SQL and its source.

## How it works

- `lib/facts/source.ts` is the single source of truth. The static sections and the database seed are both generated from it.
- `lib/ask/` turns a question into SQL: prompt, model call, then `sql-guard.ts`, which accepts exactly one read-only SELECT. The browser re-checks every statement before running it.
- `/api/ask` validates input, rate-limits per visitor and per day, and returns SQL only. Suggested-question chips use hand-written queries and never call the model.
- Compensation and job-search status are deliberately not in the database.

## Run locally

```bash
npm install
cp .env.example .env.local   # add OPENROUTER_API_KEY to enable free-text questions
npm run dev
```

## Checks

```bash
npm test
npm run typecheck
npm run build
```
