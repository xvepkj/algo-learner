"use client";

import { VisualizationStep, TreeNodeState } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface GreedyVisualizationProps {
  generateSteps: () => VisualizationStep[];
  type: "activity" | "huffman";
}

export default function GreedyVisualization({ generateSteps, type }: GreedyVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step) return null;

  const controls = (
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
  );

  if (type === "activity" && step.array) {
    const maxTime = Math.max(...step.array);
    const numActivities = step.array.length / 2;
    const colorMap: Record<string, string> = {
      sorted: "#339933",
      active: "#cc9900",
      comparing: "#336699",
      default: "#bbb",
    };
    return (
      <div>
        <div style={{ border: "2px inset #ccc", background: "#fff", padding: 8, marginBottom: 12 }}>
          {Array.from({ length: numActivities }, (_, i) => {
            const start = step.array![i * 2];
            const end = step.array![i * 2 + 1];
            const colorKey = step.highlights?.[i] || "default";
            const color = colorMap[colorKey] || colorMap.default;
            return (
              <div key={i} style={{ position: "relative", height: 24, marginBottom: 2 }}>
                <div
                  style={{
                    position: "absolute",
                    height: "100%",
                    left: `${(start / maxTime) * 100}%`,
                    width: `${((end - start) / maxTime) * 100}%`,
                    background: color,
                    border: "1px solid rgba(0,0,0,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    color: "#fff",
                    fontFamily: "Verdana, sans-serif",
                  }}
                >
                  [{start},{end})
                </div>
              </div>
            );
          })}
        </div>
        {controls}
      </div>
    );
  }

  if (type === "huffman" && step.tree) {
    return (
      <div>
        <div style={{ border: "2px inset #ccc", background: "#fff", padding: 12, marginBottom: 12, display: "flex", justifyContent: "center" }}>
          <HuffmanTreeView node={step.tree} />
        </div>
        {controls}
      </div>
    );
  }

  if (step.table) {
    return (
      <div>
        <div style={{ overflowX: "auto", marginBottom: 12 }}>
          <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", border: "2px outset #ccc", fontSize: "11px", fontFamily: "Verdana, sans-serif" }}>
            <tbody>
              {step.table.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ border: "1px solid #999", padding: "2px 6px", textAlign: "center" }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {controls}
      </div>
    );
  }

  return controls;
}

function HuffmanTreeView({ node }: { node: TreeNodeState }) {
  const colorMap: Record<string, string> = {
    active: "#cc9900",
    sorted: "#339933",
    new: "#336699",
  };
  const bg = colorMap[node.color || ""] || "#999";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: bg,
          border: "1px solid #333",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "10px",
          fontWeight: "bold",
          color: "#fff",
          fontFamily: "Verdana, sans-serif",
        }}
      >
        {node.value}
      </div>
      {(node.left || node.right) && (
        <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
          {node.left && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: "9px", color: "#666" }}>0</span>
              <div style={{ width: 1, height: 8, background: "#999" }} />
              <HuffmanTreeView node={node.left} />
            </div>
          )}
          {node.right && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: "9px", color: "#666" }}>1</span>
              <div style={{ width: 1, height: 8, background: "#999" }} />
              <HuffmanTreeView node={node.right} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
