"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface SignalVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const colorMap: Record<string, { bg: string; color: string }> = {
  active: { bg: "#ffffcc", color: "#000" },
  processing: { bg: "#cce5ff", color: "#000" },
  computed: { bg: "#ccffcc", color: "#000" },
  default: { bg: "#eee", color: "#000" },
};

export default function SignalVisualization({ generateSteps }: SignalVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  return (
    <div>
      {step?.array && (
        <div style={{ border: "2px inset #ccc", background: "#fff", padding: 8, marginBottom: 12, fontFamily: "'Courier New', monospace" }}>
          <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            {step.array.map((val, i) => {
              const hl = step.highlights?.[i];
              const colors = colorMap[hl || "default"];
              return (
                <div key={i} style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #999", background: colors.bg, color: colors.color, fontSize: "12px", fontWeight: "bold" }}>{val}</div>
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
                    <td key={j} style={{ border: "1px solid #999", padding: "2px 6px", textAlign: "center", background: i === 0 ? "#ddd" : "#fff" }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <PlaybackControls isPlaying={anim.isPlaying} currentStep={anim.currentStep} totalSteps={anim.totalSteps} speed={anim.speed} onPlay={anim.play} onPause={anim.pause} onStepForward={anim.stepForward} onStepBackward={anim.stepBackward} onReset={anim.reset} onSpeedChange={anim.setSpeed} onGoToStep={anim.goToStep} description={step?.description || ""} />
    </div>
  );
}
