import { z } from "zod";
import { Resend } from "resend";
import { OWNER } from "@/lib/data";
import { parse, limit, failure } from "@/lib/server";

const line = z
  .string()
  .trim()
  .max(100)
  .regex(/^[^\r\n]*$/);
const form = z
  .object({
    name: line.min(1),
    company: line.optional(),
    email: z.email().max(254),
    message: z.string().trim().min(1).max(4000),
  })
  .strict();
export async function POST(req: Request) {
  const stop = await limit(req, "contact", 5);
  if (stop) return stop;
  const fields = await parse(req, form);
  if (!fields) return failure("Invalid form", 400);
  if (!process.env.RESEND_API_KEY)
    return failure("Use the email link instead", 503);
  const { email, name, company, message } = fields;
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from:
        process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
      to: OWNER.email,
      replyTo: email,
      subject: "Portfolio message from " + name,
      text: [name, email, company || "", message].join("\n"),
    });
    if (!error) return Response.json({ success: true });
  } catch {}
  return failure("Delivery failed", 502);
}
