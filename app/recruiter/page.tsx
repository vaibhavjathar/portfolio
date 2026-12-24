import Match from "./Match";
import { ABOUT, OWNER, EXPERIENCE, BATTLE_LOG } from "@/lib/data";
export const metadata = {
  title: "Recruiter mode",
  description:
    "Match job requirements to Vaibhav’s project code and work experience.",
};
export default function Page() {
  return (
    <main className="sheet recruiter-sheet">
      <p className="eyebrow">Recruiter mode</p>
      <h1>{OWNER.name}</h1>
      <p className="lead">
        {OWNER.title} · {OWNER.location}
      </p>
      <p>
        {OWNER.education} · {EXPERIENCE[0].company}, {EXPERIENCE[0].role} (
        {EXPERIENCE[0].period})
      </p>
      <p>
        I build AI agents and the backend services they use. At Zycus, I
        designed 250 evaluation cases and built a distributed job orchestrator
        from scratch for two enterprise services. At Rises, I developed a
        multi-agent system that combined clinical findings for clinician review.
      </p>
      <div className="row my-6">
        <a className="btn" href="/Vaibhav_s_Resume.pdf" download>
          Download résumé
        </a>
        <a href={"mailto:" + OWNER.email}>Email Vaibhav ↗</a>
        <a href={OWNER.linkedin}>LinkedIn ↗</a>
      </div>
      <details className="panel" id="resume-skills">
        <summary className="font-semibold">
          Technical skills and certifications
        </summary>
        <dl className="grid gap-4 sm:grid-cols-2">
          {ABOUT.techStack.map(({ label, items }) => (
            <div key={label}>
              <dt className="eyebrow">{label}</dt>
              <dd className="muted mt-1">{items}</dd>
            </div>
          ))}
          <div>
            <dt className="eyebrow">Certifications</dt>
            {BATTLE_LOG.certifications.map((c) => (
              <dd key={c.url} className="mt-1">
                <a href={c.url}>{c.title} ↗</a> · {c.issuer}, {c.date}
              </dd>
            ))}
          </div>
        </dl>
      </details>
      <Match />
    </main>
  );
}
