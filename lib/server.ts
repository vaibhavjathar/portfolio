import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";

export const failure = (error: string, status: number) =>
  Response.json({ error }, { status });
export const equal = (a: string, b: string) =>
  !!a &&
  !!b &&
  timingSafeEqual(
    ...([a, b].map((x) => createHash("sha256").update(x).digest()) as [
      Buffer,
      Buffer,
    ]),
  );

export async function raw(req: Request, max = 32768) {
  const reader = req.body?.getReader();
  if (!reader || Number(req.headers.get("content-length")) > max) return null;
  const chunks: Buffer[] = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return Buffer.concat(chunks);
    size += value.length;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(Buffer.from(value));
  }
}
export async function parse<T>(req: Request, schema: z.ZodType<T>) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return;
  try {
    const body = await raw(req);
    if (body) return schema.safeParse(JSON.parse(body.toString())).data;
  } catch {
    return;
  }
}

const buckets = new Map<string, number>();
export const configured = () =>
  Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
export async function redis(...args: (string | number)[]) {
  const res = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: "POST",
    cache: "no-store",
    headers: {
      Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(2500),
  });
  const data = await res.json();
  if (!res.ok || data.error) throw Error("Redis unavailable");
  return data.result;
}
export async function limit(req: Request, scope: string, cap: number) {
  const ip = process.env.VERCEL
    ? req.headers.get("x-vercel-forwarded-for")
    : process.env.TRUST_PROXY === "1"
      ? req.headers.get("x-real-ip")
      : null;
  const minute = Math.floor(Date.now() / 60000);
  const key =
    "portfolio:" +
    minute +
    ":" +
    scope +
    ":" +
    createHash("sha256")
      .update(ip || "shared")
      .digest("hex");
  let hits: number;
  if (configured()) {
    try {
      hits = Number(
        await redis(
          "EVAL",
          "local n=redis.call('incr',KEYS[1]) if n==1 then redis.call('expire',KEYS[1],120) end return n",
          1,
          key,
        ),
      );
    } catch {
      return failure("Temporarily unavailable", 503);
    }
  } else {
    if (buckets.size > 1000)
      for (const k of buckets.keys())
        if (!k.startsWith("portfolio:" + minute + ":")) buckets.delete(k);
    if (buckets.size > 10000 && !buckets.has(key)) return failure("Busy", 429);
    hits = (buckets.get(key) || 0) + 1;
    buckets.set(key, hits);
  }
  if (hits > cap) return failure("Please retry in a minute", 429);
}
