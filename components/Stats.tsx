"use client";
import { useState, useEffect, useRef } from "react";

type Results = {
  repos: number | null;
};
export default function Stats({
  projects,
  internships,
  certifications,
}: {
  projects: number;
  internships: number;
  certifications: number;
}) {
  const section = useRef<HTMLElement>(null);
  const [data, set] = useState<Results | null>();
  useEffect(() => {
    const c = new AbortController();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fetch("/api/stats?summary=1", { signal: c.signal })
          .then((r) => (r.ok ? r.json() : null))
          .then(set)
          .catch(() => {
            if (!c.signal.aborted) set(null);
          });
      },
      { rootMargin: "320px" },
    );
    observer.observe(section.current!);
    return () => {
      observer.disconnect();
      c.abort();
    };
  }, []);
  return (
    <section
      ref={section}
      className="max-w-5xl mx-auto py-12 px-6"
      aria-label="Portfolio in numbers"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-[var(--border)] py-9 gap-8 text-center font-mono">
        {[
          [projects, "Projects"],
          [internships, "Internships"],
          [certifications, "Certifications"],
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
