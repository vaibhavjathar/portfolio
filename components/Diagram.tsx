"use client";
import { ReactFlow, Controls, Background, Position } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useState } from "react";
export default function Diagram({ stages }: { stages: [string, string][] }) {
  const [index, set] = useState(0);
  const nodes = stages.map(([label], i) => ({
    id: String(i),
    position: { x: i === 1 || i === 2 ? 210 : 0, y: i < 2 ? 0 : 110 },
    sourcePosition:
      i === 1 ? Position.Bottom : i === 2 ? Position.Left : Position.Right,
    targetPosition:
      i === 2 ? Position.Top : i === 3 ? Position.Right : Position.Left,
    data: { label },
    style: {
      background: "var(--surface)",
      color: "var(--foreground)",
      borderColor: i === index ? "var(--accent)" : "var(--border)",
    },
  }));
  const edges = [
    ["0", "1"],
    ["1", "2"],
    ["2", "3"],
  ].map(([source, target]) => ({
    id: source,
    target,
    source,
    style: { stroke: "var(--accent)" },
  }));
  return (
    <section>
      <h2>How it works</h2>
      <p className="muted">Select a stage to inspect its job.</p>
      <div className="diagram">
        <ReactFlow
          fitView
          fitViewOptions={{ padding: 0.2 }}
          nodes={nodes}
          edges={edges}
          nodesDraggable={false}
          nodesConnectable={false}
          zoomOnScroll={false}
          onNodeClick={(_, n) => set(Number(n.id))}
        >
          <Background />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
      <div className="row my-4">
        {stages.map(([title], i) => (
          <button
            key={title}
            aria-pressed={index === i}
            className="btn"
            onClick={() => set(i)}
          >
            {i + 1}. {title}
          </button>
        ))}
      </div>
      <p aria-live="polite">{stages[index][1]}</p>
    </section>
  );
}
