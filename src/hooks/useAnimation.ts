"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { VisualizationStep } from "@/lib/types";

export function useAnimation(steps: VisualizationStep[]) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const stepForward = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);

  const stepBackward = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    pause();
    setCurrentStep(0);
  }, [pause]);

  const goToStep = useCallback(
    (step: number) => {
      setCurrentStep(Math.max(0, Math.min(step, steps.length - 1)));
    },
    [steps.length]
  );

  useEffect(() => {
    if (isPlaying) {
      clearTimer();
      timerRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }
    return clearTimer;
  }, [isPlaying, speed, steps.length, clearTimer]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          if (isPlaying) { pause(); } else { play(); }
          break;
        case "ArrowRight":
          e.preventDefault();
          pause();
          stepForward();
          break;
        case "ArrowLeft":
          e.preventDefault();
          pause();
          stepBackward();
          break;
        case "r":
          e.preventDefault();
          reset();
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, pause, play, stepForward, stepBackward, reset]);

  return {
    currentStep,
    isPlaying,
    speed,
    setSpeed,
    play,
    pause,
    stepForward,
    stepBackward,
    reset,
    goToStep,
    step: steps[currentStep] || null,
    totalSteps: steps.length,
    progress: steps.length > 1 ? currentStep / (steps.length - 1) : 0,
  };
}
