"use client";

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onGoToStep: (step: number) => void;
  description?: string;
}

export default function PlaybackControls({
  isPlaying,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
  onGoToStep,
  description,
}: PlaybackControlsProps) {
  return (
    <div style={{ fontFamily: "'Verdana', sans-serif", fontSize: "12px" }}>
      {/* Description */}
      {description && (
        <div
          style={{
            border: "2px inset #ccc",
            background: "#fffff0",
            padding: "4px 8px",
            marginBottom: 8,
            minHeight: 20,
            fontSize: "12px",
          }}
        >
          {description}
        </div>
      )}

      {/* Scrubber */}
      <div style={{ marginBottom: 6 }}>
        <input
          type="range"
          min={0}
          max={Math.max(totalSteps - 1, 0)}
          value={currentStep}
          onChange={(e) => onGoToStep(parseInt(e.target.value))}
          style={{ width: "100%" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#666" }}>
          <span>Step {currentStep + 1}</span>
          <span>{totalSteps} total</span>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 4 }}>
          <button className="retro-btn" onClick={onReset} title="Reset (R)">
            Reset
          </button>
          <button
            className="retro-btn"
            onClick={onStepBackward}
            disabled={currentStep === 0}
            title="Step back"
          >
            &lt; Back
          </button>
          <button
            className="retro-btn"
            onClick={isPlaying ? onPause : onPlay}
            title="Play/Pause (Space)"
            style={{ fontWeight: "bold", minWidth: 60 }}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            className="retro-btn"
            onClick={onStepForward}
            disabled={currentStep >= totalSteps - 1}
            title="Step forward"
          >
            Next &gt;
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: "10px", color: "#666" }}>Speed:</span>
          <select
            value={speed}
            onChange={(e) => onSpeedChange(parseInt(e.target.value))}
          >
            <option value={1000}>Slow</option>
            <option value={500}>Normal</option>
            <option value={250}>Fast</option>
            <option value={100}>Very Fast</option>
          </select>
        </div>
      </div>
    </div>
  );
}
