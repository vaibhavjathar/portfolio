import { z } from "zod";
import { configured, equal, failure, limit, parse, redis } from "@/lib/server";
const key = "portfolio:views:v1";
const schema = z
  .object({ page: z.enum(["home", "recruiter", "projects", "blog"]) })
  .strict();
export async function POST(req: Request) {
  if (!configured()) return failure("Disabled", 503);
  const stop = await limit(req, "metrics", 30);
  if (stop) return stop;
  const data = await parse(req, schema);
  if (!data) return failure("Invalid page", 400);
  try {
    await redis("HINCRBY", key, data.page, 1);
    return new Response(null, { status: 204 });
  } catch {
    return failure("Unavailable", 503);
  }
}
export async function GET(req: Request) {
  const stop = await limit(req, "dashboard", 12);
  if (stop) return stop;
  if (
    !process.env.ANALYTICS_SECRET ||
    !equal(
      "Bearer " + process.env.ANALYTICS_SECRET,
      req.headers.get("authorization") || "",
    )
  )
    return failure("Unauthorized", 401);
  if (!configured()) return failure("Disabled", 503);
  try {
    const values = await redis(
      "HMGET",
      key,
      "home",
      "recruiter",
      "projects",
      "blog",
    );
    return Response.json(
      { counts: values.map(Number) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return failure("Unavailable", 503);
  }
}
