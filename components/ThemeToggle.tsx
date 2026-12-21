"use client";

import { useState, useCallback, useEffect } from "react";

const LINKS = 6;

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);
  const [isPulling, setIsPulling] = useState(false);
  const [overlay, setOverlay] = useState<{
    expanded: boolean;
    dark: boolean;
  } | null>(null);

  const trigger = useCallback(() => {
    if (isPulling) return;
    const toLight = isDark;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.dataset.theme = toLight ? "light" : "dark";
      setIsDark(!toLight);
      return;
    }
    setIsPulling(true);

    setTimeout(() => {
      setOverlay({ expanded: false, dark: !toLight });
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          setOverlay({ expanded: true, dark: !toLight }),
        ),
      );
    }, 280);
  }, [isDark, isPulling]);

  const onOverlayEnd = useCallback(() => {
    if (!overlay?.expanded) return;
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute(
      "data-theme",
      next ? "dark" : "light",
    );
    setOverlay(null);
    setIsPulling(false);
  }, [isDark, overlay]);

  // A tab switch or a change in motion preferences may cancel transitionend.
  useEffect(() => {
    if (!overlay?.expanded) return;
    const timer = window.setTimeout(onOverlayEnd, 850);
    return () => window.clearTimeout(timer);
  }, [overlay, onOverlayEnd]);

  return (
    <>
      {overlay && (
        <div
          onTransitionEnd={onOverlayEnd}
          className="fixed inset-0 z-[9999] pointer-events-none"
          style={{
            background: overlay.dark ? "#0a0a0a" : "#f0f0e8",
            clipPath: overlay.expanded
              ? "circle(200vmax at calc(100% - 36px) 80px)"
              : "circle(0px at calc(100% - 36px) 80px)",
            transition: "clip-path 0.7s cubic-bezier(0.77, 0, 0.18, 1)",
          }}
        />
      )}

      <button
        className="mobile-ask"
        onClick={trigger}
        aria-label={
          isDark ? "Light · Switch color scheme" : "Dark · Switch color scheme"
        }
      >
        {isDark ? "Light" : "Dark"}
      </button>
      <div
        className="pull-theme fixed top-[60px] right-5 z-40 flex flex-col items-center cursor-pointer select-none"
        onClick={trigger}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            trigger();
          }
        }}
        aria-label="Toggle theme"
      >
        {/* Ceiling pin */}
        <div
          className="w-3 h-1 rounded-full mb-0.5"
          style={{ background: "var(--accent)", opacity: 0.6 }}
        />
        <div
          className="w-[2px] h-2 rounded-full"
          style={{ background: "var(--accent)", opacity: 0.4 }}
        />

        <div className={isPulling ? "chain-pull" : ""}>
          <div className="chain-sway flex flex-col items-center">
            {Array.from({ length: LINKS }).map((_, i) => {
              const isVertical = i % 2 === 0;
              return (
                <svg
                  key={i}
                  width={isVertical ? 12 : 18}
                  height={isVertical ? 20 : 10}
                  viewBox={isVertical ? "0 0 12 20" : "0 0 18 10"}
                  fill="none"
                  style={{ marginTop: i === 0 ? 0 : -4 }}
                >
                  <ellipse
                    cx={isVertical ? 6 : 9}
                    cy={isVertical ? 10 : 5}
                    rx={isVertical ? 4 : 7}
                    ry={isVertical ? 8.5 : 3.5}
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    opacity={0.55 + i * 0.05}
                  />
                </svg>
              );
            })}

            {/* Pull ring */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              style={{ marginTop: -3 }}
            >
              <circle
                cx="10"
                cy="10"
                r="8"
                stroke="var(--accent)"
                strokeWidth="2"
                opacity="0.8"
              />
              <circle
                cx="10"
                cy="10"
                r="3.5"
                fill="var(--accent)"
                opacity="0.5"
              />
            </svg>
          </div>
        </div>

        {/* Mode label */}
        <p
          className="mt-2 font-mono text-[9px] tracking-widest"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            color: "var(--foreground)",
            opacity: 0.75,
          }}
        >
          {isDark ? "DARK" : "LIGHT"}
        </p>
      </div>
    </>
  );
}
