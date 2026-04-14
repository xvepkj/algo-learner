import { VisualizationStep, TreeNodeState } from "@/lib/types";

export function activitySelectionSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  // Activities: [start, end] — already sorted by finish time
  const activities = [
    [1, 3], [2, 5], [3, 6], [5, 7], [6, 9], [8, 10], [9, 12],
  ];
  const selected: number[] = [];

  // Flatten to array format: [s0, e0, s1, e1, ...]
  const toArray = () => activities.flatMap(([s, e]) => [s, e]);

  steps.push({
    array: toArray(),
    highlights: {},
    description: `Activity Selection: ${activities.length} activities sorted by finish time. Select max non-overlapping.`,
  });

  // Always select first activity
  selected.push(0);
  steps.push({
    array: toArray(),
    highlights: { 0: "sorted" },
    description: `Select activity 0 [${activities[0][0]},${activities[0][1]}). First activity always selected.`,
    codeLine: 3,
  });

  let lastEnd = activities[0][1];

  for (let i = 1; i < activities.length; i++) {
    const h: Record<number, string> = {};
    selected.forEach((s) => (h[s] = "sorted"));
    h[i] = "comparing";

    steps.push({
      array: toArray(),
      highlights: h,
      description: `Check activity ${i} [${activities[i][0]},${activities[i][1]}). Start ${activities[i][0]} >= last end ${lastEnd}?`,
      codeLine: 5,
    });

    if (activities[i][0] >= lastEnd) {
      selected.push(i);
      lastEnd = activities[i][1];
      h[i] = "sorted";
      steps.push({
        array: toArray(),
        highlights: { ...h },
        description: `Selected! Activity ${i} [${activities[i][0]},${activities[i][1]}) is compatible. Total selected: ${selected.length}`,
        codeLine: 6,
      });
    } else {
      h[i] = "active";
      steps.push({
        array: toArray(),
        highlights: { ...h },
        description: `Skipped. Activity ${i} overlaps (start ${activities[i][0]} < ${lastEnd}).`,
        codeLine: 8,
      });
    }
  }

  const finalH: Record<number, string> = {};
  selected.forEach((s) => (finalH[s] = "sorted"));
  steps.push({
    array: toArray(),
    highlights: finalH,
    description: `Activity Selection complete! Selected ${selected.length} activities.`,
  });

  return steps;
}

interface HuffmanNode {
  char?: string;
  freq: number;
  left?: HuffmanNode;
  right?: HuffmanNode;
}

function toTreeState(node: HuffmanNode, color?: string): TreeNodeState {
  return {
    value: node.char ? `${node.char}:${node.freq}` : node.freq,
    color: color || (node.char ? "sorted" : undefined),
    left: node.left ? toTreeState(node.left) : null,
    right: node.right ? toTreeState(node.right) : null,
  };
}

export function huffmanSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const chars: HuffmanNode[] = [
    { char: "A", freq: 5 },
    { char: "B", freq: 9 },
    { char: "C", freq: 12 },
    { char: "D", freq: 13 },
    { char: "E", freq: 16 },
    { char: "F", freq: 45 },
  ];

  const queue: HuffmanNode[] = [...chars].sort((a, b) => a.freq - b.freq);

  steps.push({
    tree: { value: "Queue", left: null, right: null },
    table: [
      ["Char", ...chars.map((c) => c.char!)],
      ["Freq", ...chars.map((c) => c.freq)],
    ],
    description: `Huffman Encoding: Characters with frequencies. Build optimal prefix tree.`,
  });

  while (queue.length > 1) {
    const left = queue.shift()!;
    const right = queue.shift()!;
    const merged: HuffmanNode = {
      freq: left.freq + right.freq,
      left,
      right,
    };

    queue.push(merged);
    queue.sort((a, b) => a.freq - b.freq);

    steps.push({
      tree: toTreeState(merged, "new"),
      description: `Merge two smallest: ${left.char || left.freq}(${left.freq}) + ${right.char || right.freq}(${right.freq}) = ${merged.freq}. Queue size: ${queue.length}`,
      codeLine: 5,
    });
  }

  if (queue.length > 0) {
    steps.push({
      tree: toTreeState(queue[0], "sorted"),
      description: "Huffman tree complete! Left edges = 0, right edges = 1.",
    });
  }

  return steps;
}
