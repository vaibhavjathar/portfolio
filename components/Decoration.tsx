"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Thumbnail = dynamic(() => import("./Thumbnail"), { ssr: false });
const Neural = dynamic(() => import("./backgrounds/NeuralBackground"), {
  ssr: false,
});
const Circuit = dynamic(() => import("./backgrounds/CircuitBackground"), {
  ssr: false,
});

export default function Decoration({
  thumbnail,
  neural,
  circuit,
}: {
  thumbnail?: string;
  neural?: boolean;
  circuit?: boolean;
}) {
  const anchor = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  useEffect(() => {
    const node = anchor.current!;
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      aria-hidden="true"
      ref={anchor}
      className={
        thumbnail ? "w-full h-full" : "absolute inset-0 pointer-events-none"
      }
    >
      {visible &&
        (thumbnail ? (
          <Thumbnail name={thumbnail} />
        ) : neural ? (
          <Neural />
        ) : circuit ? (
          <Circuit />
        ) : null)}
    </div>
  );
}
