"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface NumericalVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const colorMap: Record<string, string> = {
  active: "#ffffcc",
  pivot: "#ffffcc",
  computed: "#ccffcc",
  target: "#ffddcc",
  result: "#99ff99",
};

export default function NumericalVisualization({ generateSteps }: NumericalVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  return (
    <div>
      {step?.table && (
        <div style={{ overflowX: "auto", marginBottom: 12 }}>
          <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", fontSize: "11px", fontFamily: "'Courier New', monospace" }}>
            <tbody>
              {step.table.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => {
                    const key = i * 100 + j;
                    const hl = step.highlights?.[key];
                    return (
                      <td key={j} style={{ border: "1px solid #999", padding: "2px 6px", textAlign: "center", background: hl ? (colorMap[hl] || "#fff") : i === 0 ? "#ddd" : "#fff" }}>{cell}</td>
                    );
                  })}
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
