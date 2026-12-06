import { NextResponse } from "next/server";
import { z } from "zod";
import { ask } from "@/lib/ask/handler";
import { generateAnswer, isModelConfigured } from "@/lib/ask/model";
import { createRateLimiter } from "@/lib/ask/rate-limit";

export const runtime = "nodejs";

const PER_VISITOR = createRateLimiter({ limit: 6, windowMs: 60_000 });
const ALL_VISITORS = createRateLimiter({ limit: 400, windowMs: 24 * 60 * 60_000 });
const MAX_BODY_BYTES = 1_000;

const bodySchema = z.object({ question: z.string() });

const clientKey = (request: Request): string =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

export async function POST(request: Request): Promise<NextResponse> {
  if (!isModelConfigured()) {
    return NextResponse.json({ ok: false, code: "unavailable", message: "AI answers are not enabled." }, { status: 503 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, code: "invalid_question", message: "Question is too long." }, { status: 413 });
  }

  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(JSON.parse(raw));
  } catch {
    return NextResponse.json({ ok: false, code: "invalid_question", message: "Send { question: string }." }, { status: 400 });
  }

  if (!PER_VISITOR.check(clientKey(request)) || !ALL_VISITORS.check("all")) {
    return NextResponse.json(
      { ok: false, code: "unavailable", message: "Too many questions for now. The suggested questions still work." },
      { status: 429 },
    );
  }

  const result = await ask(parsed.question, { generate: generateAnswer });
  return NextResponse.json(result, { status: result.ok ? 200 : result.code === "unavailable" ? 503 : 422 });
}
