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
