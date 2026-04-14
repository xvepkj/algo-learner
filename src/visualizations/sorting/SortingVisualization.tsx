"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface SortingVisualizationProps {
  generateSteps: (arr: number[]) => VisualizationStep[];
}

const defaultArray = [38, 27, 43, 3, 9, 82, 10, 64, 15, 50];

const colorMap: Record<string, string> = {
  comparing: "#cc9900",
  sorted: "#336699",
  active: "#cc9900",
  pivot: "#cc0000",
  default: "#999",
  minimum: "#cc9900",
  swapping: "#cc9900",
  merged: "#669",
};

export default function SortingVisualization({ generateSteps }: SortingVisualizationProps) {
  const steps = generateSteps(defaultArray);
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step || !step.array) return null;

  const maxVal = Math.max(...step.array);

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 3,
          height: 220,
          border: "2px inset #ccc",
          background: "#fff",
          padding: "8px 4px 4px 4px",
          marginBottom: 12,
        }}
      >
        {step.array.map((value, index) => {
          const heightPercent = (value / maxVal) * 100;
          const colorKey = step.highlights?.[index] || "default";
          const color = colorMap[colorKey] || colorMap.default;

          return (
            <div
              key={index}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, maxWidth: 36 }}
            >
              <span style={{ fontSize: "10px", color: "#666", fontFamily: "Verdana, sans-serif", marginBottom: 2 }}>
                {value}
              </span>
              <div
                style={{
                  width: "100%",
                  height: `${heightPercent}%`,
                  background: color,
                  border: "1px solid rgba(0,0,0,0.2)",
                }}
              />
              {step.labels?.[index] && (
                <span style={{ fontSize: "9px", color: "#336699", fontWeight: "bold", marginTop: 1 }}>
                  {step.labels[index]}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 12, fontSize: "10px", fontFamily: "Verdana, sans-serif" }}>
        {Array.from(new Set(Object.values(step.highlights || {}))).map((key) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <div style={{ width: 10, height: 10, background: colorMap[key] || colorMap.default, border: "1px solid #999" }} />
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
