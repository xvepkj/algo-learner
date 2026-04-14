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

export function jumpSearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const n = arr.length;
  const jumpSize = Math.floor(Math.sqrt(n));

  steps.push({ array: [...arr], highlights: {}, description: `Jump Search: Looking for ${target}. Jump size = √${n} = ${jumpSize}` });

  let prev = 0;
  let curr = jumpSize;

  while (curr < n && arr[Math.min(curr, n) - 1] < target) {
    const h: Record<number, string> = {};
    h[Math.min(curr, n) - 1] = "comparing";
    for (let k = prev; k < Math.min(curr, n); k++) h[k] = h[k] || "eliminated";
    steps.push({ array: [...arr], highlights: h, description: `Jump: arr[${Math.min(curr, n) - 1}] = ${arr[Math.min(curr, n) - 1]} < ${target}. Jump forward.`, codeLine: 4 });
    prev = curr;
    curr += jumpSize;
  }

  steps.push({ array: [...arr], highlights: { [prev]: "active" }, description: `Block found between index ${prev} and ${Math.min(curr, n) - 1}. Linear scan.`, codeLine: 7 });

  let found = false;
  while (prev < Math.min(curr, n)) {
    steps.push({ array: [...arr], highlights: { [prev]: "comparing" }, description: `Scan: arr[${prev}] = ${arr[prev]} ${arr[prev] === target ? "==" : "!="} ${target}`, codeLine: 9 });
    if (arr[prev] === target) {
      steps.push({ array: [...arr], highlights: { [prev]: "found" }, description: `Found ${target} at index ${prev}!` });
      found = true;
      break;
    }
    if (arr[prev] > target) break;
    prev++;
  }

  if (!found) {
    steps.push({ array: [...arr], highlights: {}, description: `${target} not found.` });
  }
  return steps;
}

export function interpolationSearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  let low = 0;
  let high = arr.length - 1;

  steps.push({ array: [...arr], highlights: { [low]: "active", [high]: "active" }, description: `Interpolation Search: Looking for ${target}` });

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (low === high) {
      if (arr[low] === target) steps.push({ array: [...arr], highlights: { [low]: "found" }, description: `Found ${target} at index ${low}!` });
      break;
    }

    const pos = low + Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));
    steps.push({ array: [...arr], highlights: { [low]: "active", [high]: "active", [pos]: "comparing" }, description: `Interpolated position: ${pos}. arr[${pos}] = ${arr[pos]}`, codeLine: 5 });

    if (arr[pos] === target) {
      steps.push({ array: [...arr], highlights: { [pos]: "found" }, description: `Found ${target} at index ${pos}!` });
      break;
    } else if (arr[pos] < target) {
      steps.push({ array: [...arr], highlights: { [pos]: "eliminated" }, description: `${arr[pos]} < ${target}. Search right.`, codeLine: 8 });
      low = pos + 1;
    } else {
      steps.push({ array: [...arr], highlights: { [pos]: "eliminated" }, description: `${arr[pos]} > ${target}. Search left.`, codeLine: 10 });
      high = pos - 1;
    }
  }
  return steps;
}
