"use client";
import Enquiry from "./Enquiry";
import { PROJECTS } from "@/lib/data";
import { Fragment, useState } from "react";
import { matchRole, source, studies, evidence } from "@/lib/evidence";
export default function Match() {
  const [value, change] = useState("");
  const [viewed, record] = useState<string[]>([]);
  function set(value: string) {
    change(value);
    record([]);
  }
  function opened(id: string) {
    record((old) => (old.includes(id) ? old : [...old, id]));
  }
  const { skills, matches, demonstrated, listed, gaps } = matchRole(value);
  const groups = value.trim()
    ? [{ kind: "Matches", items: matches }]
    : ["Experience", "Project"].map((kind) => ({
        kind,
        items: evidence
          .filter((e) => e.kind === kind)
          .map((e) => ({ ...e, hits: e.skills })),
      }));
  return (
    <>
      <section className="panel">
        <label htmlFor="jd" className="text-2xl font-semibold">
          Which skills does your role need?
        </label>
        <p className="muted">
          Paste a job description or list technologies. Matching happens in this
          tab. The text stays here and clears on reload.
        </p>
        <textarea
          id="jd"
          autoComplete="off"
          spellCheck={false}
          maxLength={12000}
          rows={4}
          value={value}
          onChange={(e) => set(e.target.value)}
          placeholder="Python, FastAPI, PostgreSQL, Kubernetes…"
        />
        <div className="row">
          {Object.entries({
            Backend: "Python, FastAPI, PostgreSQL, Redis, Kubernetes, Kafka",
            "Applied AI": "RAG, LangGraph, Python, MCP, PyTorch",
            "Computer vision": "OpenCV, Python, Apple Vision, Swift",
          }).map(([name, text]) => (
            <button className="btn" key={name} onClick={() => set(text)}>
              {name}
            </button>
          ))}
          <button onClick={() => set("")}>Clear</button>
        </div>
      </section>
      <div aria-live="polite">
        {value.trim() ? (
          <>
            <h2>
              {skills.length
                ? demonstrated.length +
                  " of " +
                  skills.length +
                  " recognized skills have work examples"
                : "No recognized skills yet"}
            </h2>
            <p className="muted">
              Keyword coverage only. Unrecognized terms, seniority and years of
              experience are excluded.
            </p>
            {listed.length > 0 && (
              <p>
                Listed on the résumé without a specific work example here —{" "}
                <strong>{listed.join(", ")}</strong>
              </p>
            )}
            {gaps.length > 0 && (
              <p>
                Missing evidence for <strong>{gaps.join(", ")}</strong>
              </p>
            )}
          </>
        ) : (
          <>
            <h2>Work experience</h2>
            <p className="muted">
              Three internships across enterprise AI, healthcare and financial
              services. <a href="#project-list">Jump to projects ↓</a>
            </p>
          </>
        )}
      </div>
      {skills.length > 0 && (
        <Enquiry key={skills.join(",")} skills={skills} viewed={viewed} />
      )}
      {groups.map(({ kind, items }) => (
        <Fragment key={kind}>
          {kind === "Project" && <h2 id="project-list">Projects</h2>}
          <div className="work-grid">
            {items.map((item) => {
              const study = studies[item.id];
              const repo =
                study && PROJECTS.find((p) => p.id === item.id)?.github;
              const shown =
                kind === "Matches" ? item.hits : item.hits.slice(0, 5);
              const extra = item.hits.slice(shown.length);
              return (
                <article
                  className="panel"
                  key={item.id}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) opened(item.id);
                  }}
                >
                  <header>
                    <p className="eyebrow">{item.attribution}</p>
                    <h3>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.title} <span aria-hidden="true">↗</span>
                      </a>
                    </h3>
                    <div className="row">
                      {repo && (
                        <a
                          href={repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`GitHub repository for ${item.title}`}
                        >
                          GitHub ↗
                        </a>
                      )}
                      {shown.map((s) => (
                        <mark key={s}>{s}</mark>
                      ))}
                    </div>
                  </header>
                  <div className="work-body">
                    <p>{item.summary}</p>
                    {item.kind === "Experience" && (
                      <p className="work-highlight">{item.points[0]}</p>
                    )}
                    {(item.kind !== "Experience" ||
                      item.points.length > 1 ||
                      extra.length > 0) && (
                      <details
                        onToggle={(e) => {
                          if (e.currentTarget.open) opened(item.id);
                        }}
                      >
                        <summary>Implementation details</summary>
                        {study && (
                          <p className="work-highlight">{study.measure}</p>
                        )}
                        <ul className="list-disc space-y-3 pl-5 leading-relaxed">
                          {item.points
                            .slice(item.kind === "Experience" ? 1 : 0)
                            .map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                        </ul>
                        {study && <p className="muted">{study.tradeoff}</p>}
                        <div className="row">
                          {extra.map((s) => (
                            <mark key={s}>{s}</mark>
                          ))}
                          {study?.files.map((f) => (
                            <a
                              key={f}
                              href={source(item.id, f)}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {f} ↗
                            </a>
                          ))}
                        </div>
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Fragment>
      ))}
      {skills.length > 0 && (
        <a
          href="#follow-up"
          onClick={() => {
            const d = document.querySelector<HTMLDetailsElement>("#follow-up");
            if (d instanceof HTMLDetailsElement) d.open = true;
          }}
        >
          Contact Vaibhav ↑
        </a>
      )}
    </>
  );
}
