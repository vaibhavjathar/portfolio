import { z } from "zod";
import { evidence, skillCoverage, vocabulary } from "./evidence";

const unique = (v: string[]) => new Set(v).size === v.length;
export const enquiry = z
  .object({
    email: z.email().max(254),
    company: z
      .string()
      .trim()
      .max(80)
      .regex(/^[^\r\n]*$/),
    consent: z.literal(true),
    skills: z
      .array(z.enum(vocabulary))
      .min(1)
      .max(vocabulary.length)
      .refine(unique),
    viewed: z
      .array(z.enum(evidence.map((e) => e.id)))
      .max(evidence.length)
      .refine(unique),
  })
  .strict();
export type Enquiry = z.infer<typeof enquiry>;
export function summary({
  skills,
  viewed,
}: Pick<Enquiry, "skills" | "viewed">) {
  const { demonstrated: found, listed, gaps } = skillCoverage(skills);
  return [
    "Compared " + skills.length + " skills in recruiter mode.",
    "Matched skills — " + (found.join(", ") || "none"),
    listed.length ? "Listed on résumé only — " + listed.join(", ") : "",
    gaps.length ? "Missing evidence — " + gaps.join(", ") : "",
    viewed.length
      ? "Opened details or links — " +
        evidence
          .filter((e) => viewed.includes(e.id))
          .map((e) => e.title)
          .join(", ")
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}
export function message(data: Enquiry) {
  return [
    "A visitor used recruiter mode and requested a conversation.",
    data.email,
    data.company,
    summary(data),
  ]
    .filter(Boolean)
    .join("\n\n");
}
