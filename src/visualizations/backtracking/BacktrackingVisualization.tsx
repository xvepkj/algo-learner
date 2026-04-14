"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface BacktrackingVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const colorMap: Record<string, { bg: string; border: string }> = {
  active: { bg: "#ffffcc", border: "#cc9" },
  placed: { bg: "#ccffcc", border: "#9c9" },
  conflict: { bg: "#ffcccc", border: "#c99" },
  backtrack: { bg: "#ffddcc", border: "#ca9" },
  given: { bg: "#dde", border: "#aac" },
};

export default function BacktrackingVisualization({ generateSteps }: BacktrackingVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  return (
    <div>
      {step?.table && (
        <div style={{ border: "2px inset #ccc", background: "#fff", padding: 8, marginBottom: 12 }}>
          <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", fontFamily: "'Courier New', monospace" }}>
            <tbody>
              {step.table.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => {
                    const key = i * 100 + j;
                    const hl = step.highlights?.[key];
                    const colors = hl ? colorMap[hl] : undefined;
                    return (
                      <td key={j} style={{
                        border: `1px solid ${colors?.border || "#999"}`,
                        padding: "4px 8px",
                        textAlign: "center",
                        background: i === 0 ? "#ddd" : colors?.bg || "#fff",
                        fontWeight: cell === "Q" ? "bold" : "normal",
                        fontSize: i === 0 ? "11px" : "14px",
                        color: cell === "Q" ? "#006600" : "#000",
                        minWidth: 30,
                      }}>
                        {cell}
                      </td>
                    );
                  })}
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
