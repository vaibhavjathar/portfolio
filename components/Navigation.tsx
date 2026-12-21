"use client";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(false);
        button.current?.focus();
      }
    }
    function outside(e: Event) {
      if (!(e.target as Element).closest(".top")) setMenu(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [menu]);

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
      <nav
        className="top"
        aria-label="Main"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenu(false);
        }}
      >
        <Link prefetch={false} className="brand" href="/">
          vaibhav.dev
        </Link>
        <button
          className="menu-toggle"
          ref={button}
          aria-label="Navigation menu"
          aria-expanded={menu}
          aria-controls="sections"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
        <div
          id="sections"
          className={menu ? "nav-items expanded" : "nav-items"}
        >
          {Object.entries({
            Projects: "projects",
            About: "about",
            Experience: "experience",
            Credentials: "battlelog",
            Contact: "contact",
          }).map(([name, id]) => (
            <Link
              key={id}
              prefetch={false}
              className="section-link"
              href={"/#" + id}
            >
              {name}
            </Link>
          ))}
          <Link href="/blog" prefetch={false} className="section-link">
            Notes
          </Link>
        </div>
        <Link
          href="/recruiter"
          prefetch={false}
          className="recruit"
          aria-current={path === "/recruiter" ? "page" : undefined}
        >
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
