import { createHmac } from "node:crypto";
import { revalidateTag } from "next/cache";
import { repositories, tag } from "@/lib/github";
import { equal, failure, raw } from "@/lib/server";
import { z } from "zod";
export async function POST(req: Request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) return failure("Disabled", 503);
  const signature = req.headers.get("x-hub-signature-256") || "";
  if (!signature) return failure("Signature required", 401);
  const body = await raw(req, 1048576);
  if (
    !body ||
    !equal(
      signature,
      "sha256=" + createHmac("sha256", secret).update(body).digest("hex"),
    )
  )
    return failure("Invalid signature", 401);
  const event = req.headers.get("x-github-event") || "";
  if (!["ping", "push", "workflow_run"].includes(event))
    return failure("Unexpected event", 400);
  try {
    const { repository } = z
      .object({ repository: z.object({ full_name: z.string() }) })
      .parse(JSON.parse(body.toString()));
    if (!repositories.includes(repository.full_name))
      return failure("Unknown project", 403);
  } catch {
    return failure("Invalid payload", 400);
  }
  revalidateTag(tag, { expire: 0 });
  return Response.json({ ok: true });
}
