"use client";
import Enquiry from "./Enquiry";
import { useState } from "react";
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
  const { skills, matches, gaps } = matchRole(value);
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
                ? skills.length -
                  gaps.length +
                  " of " +
                  skills.length +
                  " recognized skills have evidence"
                : "No recognized skills yet"}
            </h2>
            <p className="muted">
              Keyword coverage only. Unrecognized terms, seniority and years of
              experience are excluded.
            </p>
            {gaps.length > 0 && (
              <p>
                Missing evidence for <strong>{gaps.join(", ")}</strong>
              </p>
            )}
          </>
        ) : (
          <h2>Selected work</h2>
        )}
      </div>
      {skills.length > 0 && (
        <Enquiry key={skills.join(",")} skills={skills} viewed={viewed} />
      )}
      {(value.trim()
        ? matches
        : evidence
            .filter((e) => e.kind === "Experience" || studies[e.id])
            .map((e) => ({ ...e, hits: e.skills }))
      ).map((item) => (
        <article
          className="panel"
          key={item.id}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) opened(item.id);
          }}
        >
          <p className="eyebrow">{item.kind}</p>
          <h3>
            <a href={item.href} target="_blank" rel="noreferrer">
              {item.title} ↗
            </a>
          </h3>
          <div className="row">
            {item.hits.map((s) => (
              <mark key={s}>{s}</mark>
            ))}
          </div>
          <p>{item.summary}</p>
          {item.details && (
            <details
              onToggle={(e) => {
                if (e.currentTarget.open) opened(item.id);
              }}
            >
              <summary>Implementation details</summary>
              <p>{item.details}</p>
            </details>
          )}
          <div className="row">
            {studies[item.id]?.files.map((f) => (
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
        </article>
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
