import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { z } from "zod";
import { limit, parse, failure } from "@/lib/server";
import { prepare, reviewAnswer } from "@/lib/chat";
import { studies } from "@/lib/evidence";
const schema = z
  .object({
    messages: z
      .array(
        z
          .object({
            role: z.enum(["user", "assistant"]),
            content: z.string().trim().min(1).max(1600),
          })
          .strict(),
      )
      .min(1)
      .max(6),
    project: z
      .string()
      .refine((v) => Object.hasOwn(studies, v))
      .optional(),
  })
  .strict();
let running = false;
function generate(python: string, cache: string, body: string) {
  return new Promise<string>((ok, fail) => {
    const proc = spawn(python, [resolve("scripts/local_chat.py")], {
      timeout: 85000,
      env: {
        NODE_ENV: process.env.NODE_ENV,
        PATH: process.env.PATH,
        HOME: process.env.HOME,
        HF_HOME: cache,
        HF_HUB_OFFLINE: "1",
        TOKENIZERS_PARALLELISM: "false",
      },
      stdio: ["pipe", "pipe", "ignore"],
    });
    let answer = "";
    proc.stdout.setEncoding("utf8").on("data", (part) => {
      answer += part;
    });
    proc.on("error", fail);
    proc.stdin.on("error", fail);
    proc.once("close", (code) =>
      code === 0 && answer.trim()
        ? ok(answer.trim())
        : fail(Error("Inference failed")),
    );
    proc.stdin.end(body);
  });
}
const model = "openai/gpt-oss-120b";
async function complete(
  key: string,
  messages: { role: string; content: string }[],
) {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.15,
        reasoning_effort: "low",
        max_completion_tokens: 1100,
      }),
      signal: AbortSignal.timeout(24000),
    },
  );
  if (!response.ok) throw Error("Provider unavailable");
  const choice = (await response.json()).choices?.[0];
  if (
    choice?.finish_reason !== "stop" ||
    typeof choice?.message?.content !== "string"
  )
    throw Error("Incomplete response");
  return choice.message.content;
}
export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site")
    return failure("Origin rejected", 403);
  const stop = await limit(req, "chat", 15);
  if (stop) return stop;
  const data = await parse(req, schema);
  if (!data || data.messages.at(-1)?.role !== "user")
    return failure("Invalid question", 400);
  const { messages, sources, evidenceText, publicReply } = prepare(
    data.messages,
    data.project,
  );
  if (publicReply)
    return Response.json(
      { text: publicReply, sources },
      { headers: { "Cache-Control": "no-store" } },
    );
  const key = process.env.VERCEL ? process.env.GROQ_API_KEY?.trim() : undefined;
  const python = process.env.PORTFOLIO_MLX_PYTHON,
    cache = process.env.PORTFOLIO_MLX_CACHE;
  if (
    !key &&
    (process.env.VERCEL || !python || !cache || process.platform !== "darwin")
  )
    return failure("Use the browser model", 503);
  if (!key && running)
    return failure("Local model busy. Try again shortly.", 429);
  if (!key) running = true;
  try {
    const raw = key
      ? await complete(key, messages)
      : await generate(python!, cache!, JSON.stringify(messages));
    const text = reviewAnswer(raw, evidenceText);
    if (!text)
      return failure(
        "I couldn’t verify that answer against the portfolio. Try asking about a specific project.",
        422,
      );
    return Response.json(
      { text, sources, model: key ? model : "Qwen3-4B-Instruct-2507" },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return failure(
      key
        ? "Hosted chat is temporarily unavailable. Try again or use the browser model."
        : "Qwen could not start. Check the MLX environment and model cache.",
      503,
    );
  } finally {
    if (!key) running = false;
  }
}
