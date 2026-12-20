import { Resend } from "resend";
import { enquiry, message } from "@/lib/enquiry";
import { OWNER } from "@/lib/data";
import { limit, parse, failure } from "@/lib/server";
export async function POST(req: Request) {
  const stop = await limit(req, "recruiter", 5);
  if (stop) return stop;
  if (req.headers.get("sec-fetch-site") === "cross-site")
    return failure("Origin rejected", 403);
  const data = await parse(req, enquiry);
  if (!data) return failure("Check your email and confirm what to share.", 400);
  const key = process.env.RESEND_API_KEY;
  if (!key) return failure("Email service unavailable", 503);
  const requestId = req.headers.get("x-request-id");
  if (!requestId || !/^[a-f0-9-]{36}$/i.test(requestId))
    return failure("Invalid request identifier", 400);
  try {
    const { data: sent, error } = await new Resend(key).emails.send(
      {
        from:
          process.env.RESEND_FROM ||
          "Portfolio Contact <onboarding@resend.dev>",
        to: OWNER.email,
        replyTo: data.email,
        subject: "Recruiter enquiry · Vaibhav Jathar portfolio",
        text: message(data),
      },
      { idempotencyKey: "recruiter/" + requestId },
    );
    if (!error && sent?.id) return Response.json({ success: true });
  } catch {}
  return failure("Email could not be sent", 502);
}
