import { OWNER } from "@/lib/data";
import { PROJECTS } from "@/lib/data";

function Signal() {
  const paths = Array.from({ length: 37 }, (_, i) => {
    const y = i * 9 + 10,
      mid = 180 + (i - 18) * 2.5;
    const d =
      "M 0 " +
      y +
      " C 130 " +
      y +
      ", 110 " +
      mid +
      ", 190 " +
      mid +
      " S 295 " +
      (360 - y) +
      ", 380 " +
      (360 - y);
    return (
      <path key={i} d={d} opacity={0.25 + 0.7 * Math.abs(Math.cos(i / 6))} />
    );
  });
  return (
    <svg viewBox="0 0 380 360" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="ink">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".3" stopColor="currentColor" />
          <stop offset=".75" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#ink)" strokeWidth="1.25">
        {paths}
      </g>
      <circle
        cx="190"
        cy="180"
        r="41"
        fill="var(--background)"
        stroke="currentColor"
      />
      <text
        x="190"
        y="187"
        textAnchor="middle"
        fontSize="22"
        fontFamily="monospace"
        fill="currentColor"
      >
        VJ
      </text>
    </svg>
  );
}
export default function Hero() {
  return (
    <header className="hero">
      <div>
        <p className="eyebrow">Pune, India · AI Intern at Zycus</p>
        <h1>
          {OWNER.name.replace(" Jathar", "")}
          <br />
          Jathar<span>.</span>
        </h1>
        <h2>{OWNER.title}</h2>
        <p className="lead">
          I build AI systems that show their evidence, ask before taking action
          and recover when a worker fails.
        </p>
        <div className="row my-7">
          <a className="btn primary" href="#projects">
            Explore projects ↓
          </a>
          <a className="btn" href="/recruiter">
            Recruiter mode ↗
          </a>
        </div>
      </div>
      <aside>
        <Signal />
        <div className="row">
          {PROJECTS.filter((p) => p.featured).map((p, i) => (
            <a href={"/projects/" + p.id + "#lab"} key={p.id}>
              {["01 / Inbox", "02 / Drone", "03 / Wearable"][i]}
            </a>
          ))}
        </div>
      </aside>
    </header>
  );
}
