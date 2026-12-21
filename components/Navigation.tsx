"use client";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navigation() {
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
    <>
      <nav className="top">
        <Link prefetch={false} className="brand" href="/">
          vaibhav.dev
        </Link>
        {Object.entries({
          Projects: "projects",
          About: "about",
          Experience: "experience",
          "Battle Log": "battlelog",
          Contact: "contact",
        }).map(([name, id]) => (
          <Link key={id} prefetch={false} className="wide" href={"/#" + id}>
            {name}
          </Link>
        ))}
        <Link href="/blog" prefetch={false} className="wide">
          Notes
        </Link>
        <Link href="/recruiter" prefetch={false} className="recruit">
          Recruiter mode
        </Link>
        <a href="#ask" className="mobile-ask">
          Ask AI
        </a>
        <ThemeToggle />
      </nav>
    </>
  );
}
