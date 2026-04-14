"use client";

import { VisualizationStep } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface SearchingVisualizationProps {
  generateSteps: (arr: number[], target: number) => VisualizationStep[];
}

const sortedArray = [3, 9, 10, 15, 27, 38, 43, 50, 64, 82];
const target = 43;

const colorMap: Record<string, string> = {
  comparing: "#cc9900",
  found: "#339933",
  eliminated: "#ddd",
  active: "#336699",
  default: "#999",
  low: "#669",
  high: "#966",
  mid: "#cc9900",
};

export default function SearchingVisualization({ generateSteps }: SearchingVisualizationProps) {
  const steps = generateSteps(sortedArray, target);
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step || !step.array) return null;
  const maxVal = Math.max(...step.array);

  return (
    <div>
      <div style={{ textAlign: "center", fontSize: "12px", color: "#666", fontFamily: "Verdana, sans-serif", marginBottom: 8 }}>
        Searching for: <b style={{ color: "#000" }}>{target}</b>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 4,
          height: 200,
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
              style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, maxWidth: 40 }}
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
                  opacity: colorKey === "eliminated" ? 0.4 : 1,
                }}
              />
              <span style={{ fontSize: "9px", color: "#999", fontFamily: "Verdana, sans-serif", marginTop: 1 }}>{index}</span>
              {step.labels?.[index] && (
                <span style={{ fontSize: "9px", color: "#336699", fontWeight: "bold" }}>
                  {step.labels[index]}
                </span>
              )}
            </div>
          );
        })}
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
