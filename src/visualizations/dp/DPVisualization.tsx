"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface DPVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

export default function DPVisualization({ generateSteps }: DPVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step?.table) return null;

  return (
    <div>
      <div style={{ overflowX: "auto", marginBottom: 12 }}>
        <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", border: "2px outset #ccc", fontSize: "12px", fontFamily: "Verdana, sans-serif" }}>
          <tbody>
            {step.table.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => {
                  const isHeader = i === 0 || j === 0;
                  const hKey = i * 100 + j;
                  const hl = step.highlights?.[hKey];
                  let bg = isHeader ? "#ddd" : "#fff";
                  let fw = isHeader ? "bold" : "normal";
                  const color = "#000";
                  if (hl === "active") { bg = "#ffffcc"; fw = "bold"; }
                  if (hl === "computed") { bg = "#e0e8ff"; }
                  if (hl === "result") { bg = "#ccffcc"; fw = "bold"; }
                  return (
                    <td
                      key={j}
                      style={{
                        border: "1px solid #999",
                        padding: "2px 6px",
                        textAlign: "center",
                        background: bg,
                        fontWeight: fw,
                        color,
                        minWidth: 32,
                        fontSize: "11px",
                      }}
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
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
