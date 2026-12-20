"use client";
import { useEffect, useState } from "react";
import { OWNER } from "@/lib/data";
import MatrixRain from "./backgrounds/MatrixRain";
const roles = [
  OWNER.title,
  "Agentic AI Developer",
  "Backend Engineer",
  "Applied ML Engineer",
];
export default function Hero() {
  const [role, setRole] = useState(roles[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0,
      length = roles[0].length,
      deleting = true;
    let timer = setTimeout(step, 3000);
    function step() {
      length += deleting ? -1 : 1;
      if (length === 0) {
        index = (index + 1) % roles.length;
        deleting = false;
      }
      setRole(roles[index].slice(0, length));
      if (length === roles[index].length) {
        deleting = true;
        timer = setTimeout(step, 3000);
      } else timer = setTimeout(step, deleting ? 30 : 60);
    }
    return () => clearTimeout(timer);
  }, []);
  return (
    <section
      id="hero"
      className="relative min-h-svh grid place-items-center text-center px-5 overflow-hidden"
    >
      <MatrixRain />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 50%,rgba(0,255,65,0.065),transparent 80%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-6">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
          {OWNER.name}
        </h1>
        <div className="font-mono text-[var(--accent)] text-base sm:text-2xl min-h-12 sm:min-h-8 grid place-items-center">
          <span aria-hidden="true">
            {role}
            <span className="cursor">|</span>
          </span>
          <span className="sr-only">{OWNER.title}</span>
        </div>
        <p className="text-sm font-mono text-[var(--muted)]">
          Secure AI agents · Reliable APIs · Distributed systems
        </p>
        <div className="row justify-center mt-3">
          <a className="btn primary" href="#projects">
            View Systems
          </a>
          <a className="btn" href="#contact">
            Get in Touch
          </a>
        </div>
        <a className="text-sm font-mono text-[var(--accent)]" href="/recruiter">
          Recruiter mode ↗
        </a>
      </div>
      <a
        className="absolute bottom-9 font-mono text-xs tracking-widest text-[var(--muted)]"
        href="#projects"
      >
        SCROLL
        <br />⌄
      </a>
    </section>
  );
}
