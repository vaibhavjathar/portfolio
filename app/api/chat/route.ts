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
      timeout: 45000,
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
export async function POST(req: Request) {
  const stop = await limit(req, "chat", 15);
  if (stop) return stop;
  const data = await parse(req, schema);
  if (!data || data.messages.at(-1)?.role !== "user")
    return failure("Invalid question", 400);
  const python = process.env.PORTFOLIO_MLX_PYTHON,
    cache = process.env.PORTFOLIO_MLX_CACHE;
  if (process.env.VERCEL || !python || !cache || process.platform !== "darwin")
    return failure("Use the browser model", 503);
  if (running) return failure("Local model busy. Try again shortly.", 429);
  running = true;
  try {
    const { messages, sources, evidenceText } = prepare(
      data.messages,
      data.project,
    );
    const text = reviewAnswer(
      await generate(python, cache, JSON.stringify(messages)),
      evidenceText,
    );
    if (!text)
      return failure(
        "I couldn’t verify that answer against the portfolio. Try asking about a specific project.",
        422,
      );
    return Response.json(
      { text, sources },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return failure(
      "Qwen could not start. Check the MLX environment and model cache.",
      503,
    );
  } finally {
    running = false;
  }
}
