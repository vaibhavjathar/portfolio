"use client";
import { useState } from "react";
export default function Dashboard() {
  const [counts, set] = useState<number[]>([]);
  const [error, show] = useState("");
  return (
    <main className="sheet">
      <h1>Page views</h1>
      <p>
        Aggregate counts since analytics was enabled. Each reload counts as a
        view.
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const secret = new FormData(f).get("token");
          f.reset();
          set([]);
          show("");
          try {
            const res = await fetch("/api/analytics", {
              headers: { Authorization: "Bearer " + secret },
              cache: "no-store",
            });
            if (!res.ok) throw Error();
            set((await res.json()).counts);
          } catch {
            show("Check dashboard access and Redis configuration.");
          }
        }}
      >
        <label>
          Dashboard token
          <input name="token" type="password" required />
        </label>
        <button className="btn">View counts</button>
      </form>
      <p role="status">{error}</p>
      {counts.map((v, i) => (
        <div className="health" key={i}>
          {["Home", "Recruiter", "Case studies", "Notes"][i]}
          <meter max={Math.max(1, ...counts)} value={v} />
          {v}
        </div>
      ))}
    </main>
  );
}
