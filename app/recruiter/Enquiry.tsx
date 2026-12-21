"use client";
import { useState, useRef } from "react";
import { summary, message } from "@/lib/enquiry";
import { OWNER } from "@/lib/data";
export default function Enquiry({
  skills,
  viewed,
}: {
  skills: string[];
  viewed: string[];
}) {
  const [state, set] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [mailto, link] = useState("");
  const retry = useRef({ payload: "", id: "" });
  if (state === "sent")
    return (
      <p className="panel" id="follow-up" role="status">
        Thanks. Your enquiry was sent to Vaibhav.
      </p>
    );
  return (
    <details className="panel" id="follow-up">
      <summary className="text-base">
        Interested in a conversation? Contact Vaibhav
      </summary>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          if (!form.has("consent")) return;
          const data = {
            email: String(form.get("email")).trim(),
            company: String(form.get("company")).trim(),
            consent: true as const,
            skills,
            viewed,
          };
          const payload = JSON.stringify(data);
          if (payload !== retry.current.payload)
            retry.current = { payload, id: crypto.randomUUID() };
          link(
            "mailto:" +
              OWNER.email +
              "?subject=Recruiter%20enquiry&body=" +
              encodeURIComponent(message(data)),
          );
          set("sending");
          try {
            const res = await fetch("/api/recruiter", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Request-Id": retry.current.id,
              },
              body: payload,
            });
            set(res.ok && (await res.json()).success ? "sent" : "error");
          } catch {
            set("error");
          }
        }}
      >
        <fieldset disabled={state === "sending"}>
          <div className="grid sm:grid-cols-2 gap-3">
            <label>
              Work email
              <input
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
              />
            </label>
            <label>
              Company or role (optional)
              <input
                name="company"
                maxLength={80}
                autoComplete="organization"
              />
            </label>
          </div>
          <p className="whitespace-pre-line muted">
            {summary({ skills, viewed })}
          </p>
          <label className="flex items-start gap-2">
            <input
              style={{ width: "auto", margin: "6px 0" }}
              type="checkbox"
              name="consent"
              required
            />
            Share my contact details and the summary above with Vaibhav so he
            can reply. My job description stays in this tab.
          </label>
          <button className="btn primary mt-4" type="submit">
            {state === "sending" ? "Sending…" : "Send enquiry"}
          </button>
          {state === "error" && (
            <p role="alert">
              Couldn’t send. <a href={mailto}>Open your mail app</a> or try
              again.
            </p>
          )}
        </fieldset>
      </form>
    </details>
  );
}
