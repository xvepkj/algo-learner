"use client";

import { VisualizationStep, TreeNodeState } from "@/lib/types";
import { useAnimation } from "@/hooks/useAnimation";
import PlaybackControls from "@/components/visualization/PlaybackControls";

interface TreeVisualizationProps {
  generateSteps: () => VisualizationStep[];
}

const nodeColorMap: Record<string, string> = {
  default: "#999",
  active: "#cc9900",
  visited: "#336699",
  found: "#339933",
  comparing: "#669",
  inserted: "#339933",
  deleted: "#cc0000",
  current: "#cc9900",
};

export default function TreeVisualization({ generateSteps }: TreeVisualizationProps) {
  const steps = generateSteps();
  const anim = useAnimation(steps);
  const step = anim.step;

  if (!step?.tree) return null;

  return (
    <div>
      <div style={{ border: "2px inset #ccc", background: "#fff", marginBottom: 12 }}>
        <svg viewBox="0 0 500 320" style={{ width: "100%", height: "auto", maxHeight: 280 }}>
          <TreeNodeSVG node={step.tree} x={250} y={40} dx={100} />
        </svg>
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

function TreeNodeSVG({ node, x, y, dx }: { node: TreeNodeState; x: number; y: number; dx: number }) {
  const color = nodeColorMap[node.color || "default"] || nodeColorMap.default;
  const childY = y + 60;
  const childDx = Math.max(dx * 0.55, 25);

  return (
    <g>
      {node.left && (
        <>
          <line x1={x} y1={y + 15} x2={x - dx} y2={childY - 15} stroke="#999" strokeWidth={1.5} />
          <TreeNodeSVG node={node.left} x={x - dx} y={childY} dx={childDx} />
        </>
      )}
      {node.right && (
        <>
          <line x1={x} y1={y + 15} x2={x + dx} y2={childY - 15} stroke="#999" strokeWidth={1.5} />
          <TreeNodeSVG node={node.right} x={x + dx} y={childY} dx={childDx} />
        </>
      )}
      <circle cx={x} cy={y} r={18} fill={color} stroke="#333" strokeWidth={1} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="12" fontWeight="bold">
        {node.value}
      </text>
    </g>
  );
}
