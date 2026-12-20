"use client";
import { useState, useEffect } from "react";
import { PROJECTS, EXPERIENCE, BATTLE_LOG } from "@/lib/data";
import type { Health } from "@/lib/github";
type Results = {
  repos: number | null;
  followers: number | null;
  projects: Health[];
};
export default function Stats() {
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
    <section
      className="max-w-5xl mx-auto py-12 px-6"
      aria-label="Portfolio in numbers"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-[var(--border)] py-9 gap-8 text-center font-mono">
        {[
          [PROJECTS.length, "Projects"],
          [EXPERIENCE.length, "Internships"],
          [BATTLE_LOG.certifications.length, "Certifications"],
          [data?.repos ?? "—", "Public repositories"],
        ].map(([v, k]) => (
          <div key={k}>
            <strong className="text-4xl text-[var(--accent)]">{v}</strong>
            <p className="mt-2 text-xs">{k}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
