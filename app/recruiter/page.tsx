import Match from "./Match";
import { OWNER, EXPERIENCE } from "@/lib/data";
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
        I build AI systems that people can inspect and control. My work spans
        permission checks for enterprise assistants, clinical decision support
        and fault recovery in backend services.
      </p>
      <div className="row my-6">
        <a className="btn" href="/Vaibhav_s_Resume.pdf" download>
          Download résumé
        </a>
        <a href={"mailto:" + OWNER.email}>Email Vaibhav ↗</a>
        <a href={OWNER.linkedin}>LinkedIn ↗</a>
      </div>
      <Match />
    </main>
  );
}
