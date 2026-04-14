import { Algorithm, CategoryId } from "@/lib/types";

// Lazy imports for algorithm content
const contentModules: Record<string, () => Promise<{ default: Algorithm }>> = {
  "linear-search": () => import("@/content/searching/linear-search"),
  "binary-search": () => import("@/content/searching/binary-search"),
  "bubble-sort": () => import("@/content/sorting/bubble-sort"),
  "selection-sort": () => import("@/content/sorting/selection-sort"),
  "insertion-sort": () => import("@/content/sorting/insertion-sort"),
  "merge-sort": () => import("@/content/sorting/merge-sort"),
  "quick-sort": () => import("@/content/sorting/quick-sort"),
  "heap-sort": () => import("@/content/sorting/heap-sort"),
  bfs: () => import("@/content/graph/bfs"),
  dfs: () => import("@/content/graph/dfs"),
  dijkstra: () => import("@/content/graph/dijkstra"),
  fibonacci: () => import("@/content/dynamic-programming/fibonacci"),
  knapsack: () => import("@/content/dynamic-programming/knapsack"),
  "activity-selection": () => import("@/content/greedy/activity-selection"),
  "huffman-encoding": () => import("@/content/greedy/huffman-encoding"),
  "bst-operations": () => import("@/content/tree/bst-operations"),
  "tree-traversals": () => import("@/content/tree/tree-traversals"),
  kmp: () => import("@/content/string/kmp"),
};

export interface AlgorithmEntry {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
}

export const algorithmList: AlgorithmEntry[] = [
  { slug: "linear-search", name: "Linear Search", category: "searching", description: "Sequentially check each element" },
  { slug: "binary-search", name: "Binary Search", category: "searching", description: "Divide and conquer on sorted arrays" },
  { slug: "bubble-sort", name: "Bubble Sort", category: "sorting", description: "Repeatedly swap adjacent elements" },
  { slug: "selection-sort", name: "Selection Sort", category: "sorting", description: "Select minimum and place in order" },
  { slug: "insertion-sort", name: "Insertion Sort", category: "sorting", description: "Build sorted array one element at a time" },
  { slug: "merge-sort", name: "Merge Sort", category: "sorting", description: "Divide, sort, and merge subarrays" },
  { slug: "quick-sort", name: "Quick Sort", category: "sorting", description: "Partition around a pivot element" },
  { slug: "heap-sort", name: "Heap Sort", category: "sorting", description: "Sort using a binary heap structure" },
  { slug: "bfs", name: "Breadth-First Search", category: "graph", description: "Explore graph level by level" },
  { slug: "dfs", name: "Depth-First Search", category: "graph", description: "Explore graph depth-first using a stack" },
  { slug: "dijkstra", name: "Dijkstra's Algorithm", category: "graph", description: "Find shortest paths in weighted graphs" },
  { slug: "fibonacci", name: "Fibonacci (DP)", category: "dynamic-programming", description: "Compute Fibonacci with memoization" },
  { slug: "knapsack", name: "0/1 Knapsack", category: "dynamic-programming", description: "Maximize value within weight capacity" },
  { slug: "activity-selection", name: "Activity Selection", category: "greedy", description: "Select maximum non-overlapping activities" },
  { slug: "huffman-encoding", name: "Huffman Encoding", category: "greedy", description: "Build optimal prefix-free encoding tree" },
  { slug: "bst-operations", name: "BST Operations", category: "tree", description: "Insert, search, and delete in a BST" },
  { slug: "tree-traversals", name: "Tree Traversals", category: "tree", description: "In-order, pre-order, and post-order traversal" },
  { slug: "kmp", name: "KMP Pattern Matching", category: "string", description: "Efficient string matching with failure function" },
];

export async function getAlgorithm(slug: string): Promise<Algorithm | null> {
  const loader = contentModules[slug];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
}

export function getAlgorithmsByCategory(category: CategoryId): AlgorithmEntry[] {
  return algorithmList.filter((a) => a.category === category);
}

export function getAllSlugs(): string[] {
  return algorithmList.map((a) => a.slug);
}
