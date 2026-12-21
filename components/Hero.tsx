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
function RotatingRole() {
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
    <div className="role">
      <span aria-hidden="true">
        {role}
        <span className="cursor">▍</span>
      </span>
      <span className="sr-only">{OWNER.title}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-svh grid place-items-center text-center px-5"
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <MatrixRain />
        <svg
          className="horizon"
          aria-hidden="true"
          viewBox="0 -28 1440 288"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth=".85"
        >
          {Array.from({ length: 29 }, (_, i) => (
            <path
              key={i}
              strokeDasharray={i % 7 === 0 ? undefined : "1 4"}
              strokeLinecap="round"
              d={`M-10 ${42 + i * 7} C260 ${-100 + i * 15} 410 ${263 - i * 2} 726 ${201 + i * 3} S1170 ${-116 + i * 15} 1450 ${26 + i * 6}`}
              opacity={0.86 - i * 0.024}
            />
          ))}
        </svg>
      </div>
      <div className="hero-copy">
        <div className="availability">
          <i />
          Open to AI &amp; backend roles
        </div>
        <h1>
          {OWNER.name}
          <span aria-hidden="true">.</span>
        </h1>
        <RotatingRole />
        <p>
          I build AI agents and the systems behind them, from clinical decision
          support to reliable automation for enterprise teams.
        </p>
        <div className="row justify-center">
          <a className="btn primary" href="#projects">
            View projects <span aria-hidden="true">↓</span>
          </a>
          <a className="btn" href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-links">
          <a href={OWNER.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={OWNER.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href="/Vaibhav_s_Resume.pdf" download>
            Résumé ↓
          </a>
        </div>
      </div>
    </section>
  );
}
