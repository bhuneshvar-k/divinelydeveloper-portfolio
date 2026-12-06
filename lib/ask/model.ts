import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateText, Output } from "ai";
import { z } from "zod";
import type { ModelAnswer } from "./handler";
import { buildSystemPrompt } from "./prompt";

const DEFAULT_MODEL = "tencent/hy3";
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_OUTPUT_TOKENS = 600;

const answerSchema = z.object({
  sql: z.string().nullable().describe("One SELECT statement, or null when refusing"),
  refusal: z.string().nullable().describe("A short reason when refusing, otherwise null"),
});

export function isModelConfigured(): boolean {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

/** Calls the model through OpenRouter, the same provider package and model family Prvaha uses. */
export async function generateAnswer(question: string): Promise<ModelAnswer> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not set");

  const openrouter = createOpenRouter({ apiKey });
  const model = openrouter(process.env.OPENROUTER_MODEL ?? DEFAULT_MODEL, {
    reasoning: { effort: "low", exclude: true },
  });

  const { output } = await generateText({
    model,
    system: buildSystemPrompt(),
    prompt: question,
    output: Output.object({ schema: answerSchema }),
    temperature: 0,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    abortSignal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  return output;
}
