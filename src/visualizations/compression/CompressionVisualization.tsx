"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface CompressionVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const colorMap: Record<string, { bg: string; color: string }> = {
  match: { bg: "#ccffcc", color: "#000" },
  active: { bg: "#ffffcc", color: "#000" },
  computed: { bg: "#cce5ff", color: "#000" },
  default: { bg: "#eee", color: "#000" },
};

export default function CompressionVisualization({ generateSteps }: CompressionVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  return (
    <div>
      {step?.array && (
        <div style={{ border: "2px inset #ccc", background: "#fff", padding: 8, marginBottom: 12, fontFamily: "'Courier New', monospace" }}>
          <span style={{ fontSize: "10px", color: "#666", fontFamily: "Verdana, sans-serif" }}>Data:</span>
          <div style={{ display: "flex", gap: 1, flexWrap: "wrap", marginTop: 2 }}>
            {step.array.map((code, i) => {
              const hl = step.highlights?.[i];
              const colors = colorMap[hl || "default"];
              return (
                <div key={i} style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #999", background: colors.bg, color: colors.color, fontSize: "13px", fontWeight: "bold" }}>
                  {String.fromCharCode(code)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {step?.table && (
        <div style={{ overflowX: "auto", marginBottom: 12 }}>
          <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", fontSize: "11px", fontFamily: "'Courier New', monospace" }}>
            <tbody>
              {step.table.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ border: "1px solid #999", padding: "2px 6px", textAlign: "center", background: i === 0 ? "#ddd" : "#fff" }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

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
        description={step?.description || ""}
      />
    </div>
  );
}
