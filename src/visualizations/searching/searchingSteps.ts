import { VisualizationStep } from "@/lib/types";

export function linearSearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];

  steps.push({
    array: [...arr],
    highlights: {},
    description: `Linear Search: looking for ${target} by checking each element from left to right.`,
  });

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      steps.push({
        array: [...arr],
        highlights: { [i]: "found" },
        description: `Found ${target} at index ${i}!`,
        codeLine: 4,
      });
      return steps;
    }

    const h: Record<number, string> = {};
    for (let k = 0; k < i; k++) h[k] = "eliminated";
    h[i] = "comparing";
    steps.push({
      array: [...arr],
      highlights: h,
      description: `Checking index ${i}: ${arr[i]} ${arr[i] === target ? "=" : "≠"} ${target}`,
      codeLine: 3,
    });
  }

  steps.push({
    array: [...arr],
    highlights: {},
    description: `${target} not found in the array.`,
  });

  return steps;
}

export function binarySearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  let low = 0;
  let high = arr.length - 1;

  steps.push({
    array: [...arr],
    highlights: {},
    labels: { 0: "low", [arr.length - 1]: "high" },
    description: `Binary Search: looking for ${target} in a sorted array. Set low=0, high=${arr.length - 1}.`,
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    const h: Record<number, string> = {};
    const labels: Record<number, string> = {};
    // Mark eliminated regions
    for (let k = 0; k < low; k++) h[k] = "eliminated";
    for (let k = high + 1; k < arr.length; k++) h[k] = "eliminated";
    // Mark pointers
    h[low] = "low";
    h[high] = "high";
    h[mid] = "comparing";
    labels[low] = "low";
    labels[high] = "high";
    labels[mid] = "mid";

    steps.push({
      array: [...arr],
      highlights: h,
      labels,
      description: `mid = (${low} + ${high}) / 2 = ${mid}. Checking arr[${mid}] = ${arr[mid]}`,
      codeLine: 4,
    });

    if (arr[mid] === target) {
      steps.push({
        array: [...arr],
        highlights: { [mid]: "found" },
        labels: { [mid]: "found!" },
        description: `Found ${target} at index ${mid}!`,
        codeLine: 5,
      });
      return steps;
    } else if (arr[mid] < target) {
      steps.push({
        array: [...arr],
        highlights: { ...h, [mid]: "eliminated" },
        labels,
        description: `${arr[mid]} < ${target}, so target is in the right half. Set low = ${mid + 1}`,
        codeLine: 7,
      });
      low = mid + 1;
    } else {
      steps.push({
        array: [...arr],
        highlights: { ...h, [mid]: "eliminated" },
        labels,
        description: `${arr[mid]} > ${target}, so target is in the left half. Set high = ${mid - 1}`,
        codeLine: 9,
      });
      high = mid - 1;
    }
  }

  steps.push({
    array: [...arr],
    highlights: {},
    description: `${target} not found in the array.`,
  });

  return steps;
}
