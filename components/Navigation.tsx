"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [light, set] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const page = path.split("/")[1] || "home";
    if (
      process.env.NEXT_PUBLIC_ANALYTICS === "1" &&
      ["home", "blog", "projects", "recruiter"].includes(page) &&
      navigator.doNotTrack !== "1"
    )
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page }),
      }).catch(() => {});
  }, [path]);
  return (
    <nav className="top">
      <Link prefetch={false} className="brand" href="/">
        vj<span>.dev</span>
      </Link>
      <Link prefetch={false} className="wide" href="/#projects">
        Projects
      </Link>
      <Link prefetch={false} className="wide" href="/#experience">
        Experience
      </Link>
      <Link prefetch={false} href="/blog">
        Notes
      </Link>
      <Link prefetch={false} href="/recruiter" className="recruit">
        Recruiter mode
      </Link>
      <Link prefetch={false} className="wide" href="/#contact">
        Contact
      </Link>
      <a className="mobile-ask" href="#ask">
        Ask AI
      </a>
      <button
        aria-label="Toggle theme"
        onClick={() => {
          document.documentElement.dataset.theme = light ? "dark" : "light";
          set(!light);
        }}
      >
        {light ? "☾" : "☀"}
      </button>
    </nav>
  );
}
