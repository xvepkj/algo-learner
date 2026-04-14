import { VisualizationStep } from "@/lib/types";

export function bubbleSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;

  steps.push({
    array: [...arr],
    highlights: {},
    description: "Starting Bubble Sort. We will repeatedly compare adjacent elements and swap them if needed.",
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...arr],
        highlights: { [j]: "comparing", [j + 1]: "comparing" },
        description: `Comparing ${arr[j]} and ${arr[j + 1]}`,
        codeLine: 4,
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          array: [...arr],
          highlights: { [j]: "swapping", [j + 1]: "swapping" },
          description: `Swapped ${arr[j + 1]} and ${arr[j]} because ${arr[j + 1]} > ${arr[j]}`,
          codeLine: 5,
        });
      }
    }
    // Mark the last sorted element
    const sorted: Record<number, string> = {};
    for (let k = n - i - 1; k < n; k++) sorted[k] = "sorted";
    steps.push({
      array: [...arr],
      highlights: sorted,
      description: `Pass ${i + 1} complete. Element ${arr[n - i - 1]} is now in its final position.`,
    });
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    description: "Bubble Sort complete! Array is now sorted.",
  });

  return steps;
}

export function selectionSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;

  steps.push({
    array: [...arr],
    highlights: {},
    description: "Starting Selection Sort. We find the minimum element and place it at the beginning.",
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    const sorted: Record<number, string> = {};
    for (let k = 0; k < i; k++) sorted[k] = "sorted";

    steps.push({
      array: [...arr],
      highlights: { ...sorted, [i]: "active" },
      description: `Looking for minimum element starting from index ${i}`,
      codeLine: 3,
    });

    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...arr],
        highlights: { ...sorted, [minIdx]: "minimum", [j]: "comparing" },
        description: `Comparing current minimum ${arr[minIdx]} with ${arr[j]}`,
        codeLine: 5,
      });
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push({
          array: [...arr],
          highlights: { ...sorted, [minIdx]: "minimum" },
          description: `New minimum found: ${arr[minIdx]} at index ${minIdx}`,
          codeLine: 6,
        });
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({
        array: [...arr],
        highlights: { ...sorted, [i]: "swapping", [minIdx]: "swapping" },
        description: `Swapped ${arr[minIdx]} and ${arr[i]}`,
        codeLine: 8,
      });
    }
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    description: "Selection Sort complete! Array is now sorted.",
  });

  return steps;
}

export function insertionSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;

  steps.push({
    array: [...arr],
    highlights: { 0: "sorted" },
    description: "Starting Insertion Sort. First element is already 'sorted'.",
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    const sorted: Record<number, string> = {};
    for (let k = 0; k < i; k++) sorted[k] = "sorted";

    steps.push({
      array: [...arr],
      highlights: { ...sorted, [i]: "active" },
      description: `Picking element ${key} to insert into the sorted portion`,
      codeLine: 3,
    });

    while (j >= 0 && arr[j] > key) {
      const shiftVal = arr[j];
      arr[j + 1] = arr[j];
      const h: Record<number, string> = {};
      for (let k = 0; k < j; k++) h[k] = "sorted";
      h[j] = "comparing";
      h[j + 1] = "active";
      steps.push({
        array: [...arr],
        highlights: h,
        description: `Shifting ${shiftVal} right. Looking for the right spot for ${key}.`,
        codeLine: 5,
      });
      j--;
    }

    arr[j + 1] = key;
    const newSorted: Record<number, string> = {};
    for (let k = 0; k <= i; k++) newSorted[k] = "sorted";
    steps.push({
      array: [...arr],
      highlights: { ...newSorted, [j + 1]: "active" },
      description: `Inserted ${key} at position ${j + 1}`,
      codeLine: 7,
    });
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    description: "Insertion Sort complete! Array is now sorted.",
  });

  return steps;
}

export function mergeSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];

  steps.push({
    array: [...arr],
    highlights: {},
    description: "Starting Merge Sort. We will divide the array and merge sorted halves.",
  });

  function mergeSort(arr: number[], left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);

    const h: Record<number, string> = {};
    for (let k = left; k <= mid; k++) h[k] = "active";
    for (let k = mid + 1; k <= right; k++) h[k] = "comparing";
    steps.push({
      array: [...arr],
      highlights: h,
      description: `Dividing: left half [${left}..${mid}], right half [${mid + 1}..${right}]`,
      codeLine: 3,
    });

    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);

    // Merge
    const temp: number[] = [];
    let i = left,
      j = mid + 1;

    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) {
        temp.push(arr[i++]);
      } else {
        temp.push(arr[j++]);
      }
    }
    while (i <= mid) temp.push(arr[i++]);
    while (j <= right) temp.push(arr[j++]);

    for (let k = 0; k < temp.length; k++) {
      arr[left + k] = temp[k];
    }

    const mh: Record<number, string> = {};
    for (let k = left; k <= right; k++) mh[k] = "merged";
    steps.push({
      array: [...arr],
      highlights: mh,
      description: `Merged [${left}..${right}]: [${temp.join(", ")}]`,
      codeLine: 8,
    });
  }

  mergeSort(arr, 0, arr.length - 1);

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < arr.length; k++) finalHighlights[k] = "sorted";
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    description: "Merge Sort complete! Array is now sorted.",
  });

  return steps;
}

export function quickSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];

  steps.push({
    array: [...arr],
    highlights: {},
    description: "Starting Quick Sort. We partition around a pivot element.",
  });

  function quickSort(arr: number[], low: number, high: number) {
    if (low >= high) return;

    const pivotVal = arr[high];
    steps.push({
      array: [...arr],
      highlights: { [high]: "pivot" },
      description: `Choosing pivot: ${pivotVal} (last element)`,
      codeLine: 3,
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        highlights: { [high]: "pivot", [j]: "comparing", ...(i >= low ? { [i]: "active" } : {}) },
        description: `Comparing ${arr[j]} with pivot ${pivotVal}`,
        codeLine: 5,
      });

      if (arr[j] < pivotVal) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({
          array: [...arr],
          highlights: { [high]: "pivot", [i]: "swapping", [j]: "swapping" },
          description: `${arr[j]} < ${pivotVal}, swapped to position ${i}`,
          codeLine: 7,
        });
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push({
      array: [...arr],
      highlights: { [i + 1]: "sorted" },
      description: `Pivot ${pivotVal} placed at final position ${i + 1}`,
      codeLine: 9,
    });

    quickSort(arr, low, i);
    quickSort(arr, i + 2, high);
  }

  quickSort(arr, 0, arr.length - 1);

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < arr.length; k++) finalHighlights[k] = "sorted";
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    description: "Quick Sort complete! Array is now sorted.",
  });

  return steps;
}

export function heapSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;

  steps.push({
    array: [...arr],
    highlights: {},
    description: "Starting Heap Sort. First, we build a max heap.",
  });

  function heapify(arr: number[], n: number, i: number) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest !== i) {
      steps.push({
        array: [...arr],
        highlights: { [i]: "comparing", [largest]: "comparing" },
        description: `Heapify: comparing ${arr[i]} with ${arr[largest]}`,
        codeLine: 5,
      });

      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      steps.push({
        array: [...arr],
        highlights: { [i]: "swapping", [largest]: "swapping" },
        description: `Swapped ${arr[largest]} and ${arr[i]}`,
        codeLine: 7,
      });

      heapify(arr, n, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  steps.push({
    array: [...arr],
    highlights: { 0: "active" },
    description: `Max heap built. Root element is ${arr[0]} (the maximum).`,
    codeLine: 11,
  });

  // Extract elements
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];

    const sorted: Record<number, string> = {};
    for (let k = i; k < n; k++) sorted[k] = "sorted";

    steps.push({
      array: [...arr],
      highlights: { ...sorted, [0]: "swapping", [i]: "swapping" },
      description: `Moved max ${arr[i]} to position ${i}`,
      codeLine: 14,
    });

    heapify(arr, i, 0);
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    description: "Heap Sort complete! Array is now sorted.",
  });

  return steps;
}

export function countingSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;
  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);

  steps.push({ array: [...arr], highlights: {}, description: "Starting Counting Sort. Count occurrences of each value." });

  for (let i = 0; i < n; i++) {
    count[arr[i]]++;
    steps.push({ array: [...arr], highlights: { [i]: "comparing" }, description: `Counting: element ${arr[i]} at index ${i}. count[${arr[i]}] = ${count[arr[i]]}`, codeLine: 3 });
  }

  let idx = 0;
  for (let val = 0; val <= max; val++) {
    for (let c = 0; c < count[val]; c++) {
      arr[idx] = val;
      const h: Record<number, string> = {};
      for (let k = 0; k < idx; k++) h[k] = "sorted";
      h[idx] = "active";
      steps.push({ array: [...arr], highlights: h, description: `Placing value ${val} at position ${idx}`, codeLine: 8 });
      idx++;
    }
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({ array: [...arr], highlights: finalHighlights, description: "Counting Sort complete! Array is now sorted." });
  return steps;
}

export function radixSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;
  const maxVal = Math.max(...arr);
  const maxDigits = String(maxVal).length;

  steps.push({ array: [...arr], highlights: {}, description: `Starting Radix Sort. Max value: ${maxVal}, ${maxDigits} digit(s).` });

  for (let digit = 0; digit < maxDigits; digit++) {
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    for (let i = 0; i < n; i++) {
      const d = Math.floor(arr[i] / Math.pow(10, digit)) % 10;
      buckets[d].push(arr[i]);
      steps.push({ array: [...arr], highlights: { [i]: "active" }, labels: { [i]: `d=${d}` }, description: `Digit ${digit}: ${arr[i]} → bucket ${d}`, codeLine: 4 });
    }

    let idx = 0;
    for (let b = 0; b < 10; b++) for (const val of buckets[b]) { arr[idx] = val; idx++; }

    const passH: Record<number, string> = {};
    for (let k = 0; k < n; k++) passH[k] = "merged";
    steps.push({ array: [...arr], highlights: passH, description: `After ${digit === 0 ? "ones" : digit === 1 ? "tens" : "hundreds"} pass: [${arr.join(", ")}]`, codeLine: 7 });
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({ array: [...arr], highlights: finalHighlights, description: "Radix Sort complete! Array is now sorted." });
  return steps;
}

export function shellSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];
  const n = arr.length;

  steps.push({ array: [...arr], highlights: {}, description: "Starting Shell Sort with decreasing gap sequence." });

  let gap = Math.floor(n / 2);
  while (gap > 0) {
    steps.push({ array: [...arr], highlights: {}, description: `Gap = ${gap}. Performing gapped insertion sort.`, codeLine: 3 });

    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      steps.push({ array: [...arr], highlights: { [i]: "active", [i - gap]: "comparing" }, description: `Comparing arr[${i}]=${arr[i]} and arr[${i - gap}]=${arr[i - gap]}`, codeLine: 5 });

      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap];
        steps.push({ array: [...arr], highlights: { [j]: "swapping", [j - gap]: "swapping" }, description: `Shifting ${arr[j - gap]} from ${j - gap} to ${j}`, codeLine: 7 });
        j -= gap;
      }
      arr[j] = temp;
    }
    gap = Math.floor(gap / 2);
  }

  const finalHighlights: Record<number, string> = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";
  steps.push({ array: [...arr], highlights: finalHighlights, description: "Shell Sort complete! Array is now sorted." });
  return steps;
}
