"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface StringVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const colorMap: Record<string, { bg: string; color: string }> = {
  match: { bg: "#ccffcc", color: "#000" },
  mismatch: { bg: "#ffcccc", color: "#000" },
  comparing: { bg: "#ffffcc", color: "#000" },
  matched: { bg: "#99ff99", color: "#000" },
  default: { bg: "#eee", color: "#000" },
  skip: { bg: "#ddd", color: "#999" },
};

export default function StringVisualization({ generateSteps }: StringVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step?.array) return null;

  const textLen = step.array[0];
  const patternLen = step.array[1];
  const offset = step.array[2];
  const textCodes = step.array.slice(3, 3 + textLen);
  const patternCodes = step.array.slice(3 + textLen, 3 + textLen + patternLen);

  const text = textCodes.map((c) => String.fromCharCode(c));
  const pattern = patternCodes.map((c) => String.fromCharCode(c));

  return (
    <div>
      <div style={{ border: "2px inset #ccc", background: "#fff", padding: 8, marginBottom: 12, fontFamily: "'Courier New', monospace" }}>
        {/* Text row */}
        <div style={{ marginBottom: 4 }}>
          <span style={{ fontSize: "10px", color: "#666", fontFamily: "Verdana, sans-serif" }}>Text: </span>
          <div style={{ display: "flex", gap: 1, flexWrap: "wrap", marginTop: 2 }}>
            {text.map((ch, i) => {
              const hl = step.highlights?.[i];
              const colors = colorMap[hl || "default"];
              return (
                <div
                  key={i}
                  style={{
                    width: 24,
                    height: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #999",
                    background: colors.bg,
                    color: colors.color,
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  {ch}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pattern row */}
        <div>
          <span style={{ fontSize: "10px", color: "#666", fontFamily: "Verdana, sans-serif" }}>Pattern (offset={offset}): </span>
          <div style={{ display: "flex", gap: 1, flexWrap: "wrap", marginTop: 2 }}>
            {Array.from({ length: offset }, (_, i) => (
              <div key={`s-${i}`} style={{ width: 24, height: 24 }} />
            ))}
            {pattern.map((ch, i) => {
              const hl = step.highlights?.[1000 + i];
              const colors = colorMap[hl || "default"];
              return (
                <div
                  key={i}
                  style={{
                    width: 24,
                    height: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #999",
                    background: colors.bg,
                    color: colors.color,
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  {ch}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Failure function table */}
      {step.table && (
        <div style={{ overflowX: "auto", marginBottom: 12 }}>
          <span style={{ fontSize: "10px", color: "#666", fontFamily: "Verdana, sans-serif" }}>Failure Function:</span>
          <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", marginTop: 4, fontSize: "11px", fontFamily: "'Courier New', monospace" }}>
            <tbody>
              {step.table.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ border: "1px solid #999", padding: "1px 4px", textAlign: "center", background: i === 0 ? "#ddd" : "#fff" }}>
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
        description={step.description}
      />
    </div>
  );
}
