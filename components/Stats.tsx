"use client";
import { useState, useEffect } from "react";
import type { Health } from "@/lib/github";
type Results = {
  repos: number | null;
  followers: number | null;
  projects: Health[];
};
export default function Stats({ id }: { id?: string }) {
  const [data, set] = useState<Results | null>();
  useEffect(() => {
    const c = new AbortController();
    fetch("/api/stats", { signal: c.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then(set)
      .catch(() => {
        if (!c.signal.aborted) set(null);
      });
    return () => c.abort();
  }, []);
  return (
    <section className={id ? "" : "sheet"} aria-label="GitHub activity">
      {!id && (
        <>
          <p className="eyebrow">GitHub</p>
          <h2>Latest build checks</h2>
          {data?.repos != null && (
            <p>
              {data.repos} public repositories · {data.followers} followers
            </p>
          )}
        </>
      )}
      {!data ? (
        <p className="muted">
          {data === null ? "GitHub status unavailable" : "Checking GitHub…"}
        </p>
      ) : (
        data.projects
          .filter((p) => !id || id === p.id)
          .map((p) => (
            <a key={p.id} className="health" href={p.url}>
              <span>
                {id ? "Latest push" : p.name}{" "}
                {p.stars != null && " · " + p.stars + " ★"}
              </span>
              <span>
                CI {p.status} {p.commit} {p.updated} ↗
              </span>
            </a>
          ))
      )}
    </section>
  );
}
