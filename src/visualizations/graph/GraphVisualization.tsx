"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface GraphVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const nodeColorMap: Record<string, string> = {
  unvisited: "#999",
  current: "#cc9900",
  visited: "#336699",
  queued: "#669",
  found: "#339933",
  path: "#339",
  start: "#339933",
};

const edgeColorMap: Record<string, string> = {
  default: "#ccc",
  active: "#cc9900",
  visited: "#336699",
  path: "#339",
};

export default function GraphVisualization({ generateSteps }: GraphVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step?.graph) return null;
  const { nodes, edges } = step.graph;

  return (
    <div>
      <div style={{ border: "2px inset #ccc", background: "#fff", marginBottom: 12 }}>
        <svg viewBox="0 0 500 350" style={{ width: "100%", height: "auto", maxHeight: 280 }}>
          {edges.map((edge, i) => {
            const from = nodes.find((n) => n.id === edge.from);
            const to = nodes.find((n) => n.id === edge.to);
            if (!from || !to) return null;
            const color = edgeColorMap[edge.color || "default"] || edgeColorMap.default;
            return (
              <g key={i}>
                <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={2} />
                {edge.weight !== undefined && (
                  <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 8} textAnchor="middle" fontSize="11" fill="#666">
                    {edge.weight}
                  </text>
                )}
              </g>
            );
          })}
          {nodes.map((node) => {
            const color = nodeColorMap[node.color || "unvisited"] || nodeColorMap.unvisited;
            return (
              <g key={node.id}>
                <circle cx={node.x} cy={node.y} r={20} fill={color} stroke="#333" strokeWidth={1} />
                <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="13" fontWeight="bold">
                  {node.label}
                </text>
                {node.distance && (
                  <text x={node.x} y={node.y + 32} textAnchor="middle" fontSize="10" fill="#666">
                    d={node.distance}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 12, fontSize: "10px", fontFamily: "Verdana, sans-serif" }}>
        {["unvisited", "current", "visited", "queued"].map((key) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: nodeColorMap[key], border: "1px solid #333" }} />
            <span style={{ color: "#666", textTransform: "capitalize" }}>{key}</span>
          </div>
        ))}
      </div>

      <PlaybackControls
        isPlaying={anim.isPlaying}
        currentStep={anim.currentStep}
        totalSteps={anim.totalSteps}
        speed={anim.speed}
        onPlay={anim.play}
        onPause={anim.pause}
        onStepForward={anim.stepForward}
        onStepBackward={anim.stepBackward}
        onReset={anim.reset}
        onSpeedChange={anim.setSpeed}
        onGoToStep={anim.goToStep}
        description={step.description}
      />
    </div>
  );
}
