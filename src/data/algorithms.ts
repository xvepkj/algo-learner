import { Algorithm, CategoryId } from "@/lib/types";

// Lazy imports for algorithm content
const contentModules: Record<string, () => Promise<{ default: Algorithm }>> = {
  // Searching
  "linear-search": () => import("@/content/searching/linear-search"),
  "binary-search": () => import("@/content/searching/binary-search"),
  "jump-search": () => import("@/content/searching/jump-search"),
  "interpolation-search": () => import("@/content/searching/interpolation-search"),
  // Sorting
  "bubble-sort": () => import("@/content/sorting/bubble-sort"),
  "selection-sort": () => import("@/content/sorting/selection-sort"),
  "insertion-sort": () => import("@/content/sorting/insertion-sort"),
  "merge-sort": () => import("@/content/sorting/merge-sort"),
  "quick-sort": () => import("@/content/sorting/quick-sort"),
  "heap-sort": () => import("@/content/sorting/heap-sort"),
  "counting-sort": () => import("@/content/sorting/counting-sort"),
  "radix-sort": () => import("@/content/sorting/radix-sort"),
  "shell-sort": () => import("@/content/sorting/shell-sort"),
  // Graph
  bfs: () => import("@/content/graph/bfs"),
  dfs: () => import("@/content/graph/dfs"),
  dijkstra: () => import("@/content/graph/dijkstra"),
  "bellman-ford": () => import("@/content/graph/bellman-ford"),
  "floyd-warshall": () => import("@/content/graph/floyd-warshall"),
  kruskal: () => import("@/content/graph/kruskal"),
  "topological-sort": () => import("@/content/graph/topological-sort"),
  // Dynamic Programming
  fibonacci: () => import("@/content/dynamic-programming/fibonacci"),
  knapsack: () => import("@/content/dynamic-programming/knapsack"),
  lcs: () => import("@/content/dynamic-programming/lcs"),
  "edit-distance": () => import("@/content/dynamic-programming/edit-distance"),
  "coin-change": () => import("@/content/dynamic-programming/coin-change"),
  // Greedy
  "activity-selection": () => import("@/content/greedy/activity-selection"),
  "huffman-encoding": () => import("@/content/greedy/huffman-encoding"),
  // Tree
  "bst-operations": () => import("@/content/tree/bst-operations"),
  "tree-traversals": () => import("@/content/tree/tree-traversals"),
  // String
  kmp: () => import("@/content/string/kmp"),
  "rabin-karp": () => import("@/content/string/rabin-karp"),
  "boyer-moore": () => import("@/content/string/boyer-moore"),
  // Compression
  lz77: () => import("@/content/compression/lz77"),
  rle: () => import("@/content/compression/rle"),
  lzw: () => import("@/content/compression/lzw"),
  // Backtracking
  "n-queens": () => import("@/content/backtracking/n-queens"),
  "sudoku-solver": () => import("@/content/backtracking/sudoku-solver"),
  // Math
  "euclidean-gcd": () => import("@/content/math/euclidean-gcd"),
  "sieve-of-eratosthenes": () => import("@/content/math/sieve-of-eratosthenes"),
  "fast-exponentiation": () => import("@/content/math/fast-exponentiation"),
  "newtons-method": () => import("@/content/math/newtons-method"),
  // Signal Processing
  dft: () => import("@/content/signal-processing/dft"),
  convolution: () => import("@/content/signal-processing/convolution"),
  // Numerical Methods
  "gaussian-elimination": () => import("@/content/numerical/gaussian-elimination"),
  "bisection-method": () => import("@/content/numerical/bisection-method"),
};

export interface AlgorithmEntry {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
}

export const algorithmList: AlgorithmEntry[] = [
  // Searching
  { slug: "linear-search", name: "Linear Search", category: "searching", description: "Sequentially check each element" },
  { slug: "binary-search", name: "Binary Search", category: "searching", description: "Divide and conquer on sorted arrays" },
  { slug: "jump-search", name: "Jump Search", category: "searching", description: "Jump by √n blocks then linear scan" },
  { slug: "interpolation-search", name: "Interpolation Search", category: "searching", description: "Estimate position from value distribution" },
  // Sorting
  { slug: "bubble-sort", name: "Bubble Sort", category: "sorting", description: "Repeatedly swap adjacent elements" },
  { slug: "selection-sort", name: "Selection Sort", category: "sorting", description: "Select minimum and place in order" },
  { slug: "insertion-sort", name: "Insertion Sort", category: "sorting", description: "Build sorted array one element at a time" },
  { slug: "merge-sort", name: "Merge Sort", category: "sorting", description: "Divide, sort, and merge subarrays" },
  { slug: "quick-sort", name: "Quick Sort", category: "sorting", description: "Partition around a pivot element" },
  { slug: "heap-sort", name: "Heap Sort", category: "sorting", description: "Sort using a binary heap structure" },
  { slug: "counting-sort", name: "Counting Sort", category: "sorting", description: "Count occurrences for non-comparison sort" },
  { slug: "radix-sort", name: "Radix Sort", category: "sorting", description: "Sort digit by digit using stable subroutine" },
  { slug: "shell-sort", name: "Shell Sort", category: "sorting", description: "Gap-based generalization of insertion sort" },
  // Graph
  { slug: "bfs", name: "Breadth-First Search", category: "graph", description: "Explore graph level by level" },
  { slug: "dfs", name: "Depth-First Search", category: "graph", description: "Explore graph depth-first using a stack" },
  { slug: "dijkstra", name: "Dijkstra's Algorithm", category: "graph", description: "Find shortest paths in weighted graphs" },
  { slug: "bellman-ford", name: "Bellman-Ford Algorithm", category: "graph", description: "Shortest paths with negative weights" },
  { slug: "floyd-warshall", name: "Floyd-Warshall Algorithm", category: "graph", description: "All-pairs shortest paths via DP" },
  { slug: "kruskal", name: "Kruskal's Algorithm", category: "graph", description: "Minimum spanning tree with Union-Find" },
  { slug: "topological-sort", name: "Topological Sort", category: "graph", description: "Linear ordering of DAG vertices" },
  // Dynamic Programming
  { slug: "fibonacci", name: "Fibonacci (DP)", category: "dynamic-programming", description: "Compute Fibonacci with memoization" },
  { slug: "knapsack", name: "0/1 Knapsack", category: "dynamic-programming", description: "Maximize value within weight capacity" },
  { slug: "lcs", name: "Longest Common Subsequence", category: "dynamic-programming", description: "Find longest shared subsequence of two strings" },
  { slug: "edit-distance", name: "Edit Distance (Levenshtein)", category: "dynamic-programming", description: "Minimum edits to transform one string to another" },
  { slug: "coin-change", name: "Coin Change", category: "dynamic-programming", description: "Minimum coins to make a given amount" },
  // Greedy
  { slug: "activity-selection", name: "Activity Selection", category: "greedy", description: "Select maximum non-overlapping activities" },
  { slug: "huffman-encoding", name: "Huffman Encoding", category: "greedy", description: "Build optimal prefix-free encoding tree" },
  // Tree
  { slug: "bst-operations", name: "BST Operations", category: "tree", description: "Insert, search, and delete in a BST" },
  { slug: "tree-traversals", name: "Tree Traversals", category: "tree", description: "In-order, pre-order, and post-order traversal" },
  // String
  { slug: "kmp", name: "KMP Pattern Matching", category: "string", description: "Efficient string matching with failure function" },
  { slug: "rabin-karp", name: "Rabin-Karp Algorithm", category: "string", description: "Rolling hash for pattern matching" },
  { slug: "boyer-moore", name: "Boyer-Moore Algorithm", category: "string", description: "Fast right-to-left pattern matching" },
  // Compression
  { slug: "lz77", name: "LZ77 Compression", category: "compression", description: "Sliding window dictionary compression" },
  { slug: "rle", name: "Run-Length Encoding", category: "compression", description: "Replace consecutive runs with count+value" },
  { slug: "lzw", name: "LZW Compression", category: "compression", description: "Dictionary-based adaptive compression" },
  // Backtracking
  { slug: "n-queens", name: "N-Queens Problem", category: "backtracking", description: "Place N non-attacking queens on a board" },
  { slug: "sudoku-solver", name: "Sudoku Solver", category: "backtracking", description: "Solve puzzles by constraint backtracking" },
  // Math
  { slug: "euclidean-gcd", name: "Euclidean GCD", category: "math", description: "Greatest common divisor by repeated division" },
  { slug: "sieve-of-eratosthenes", name: "Sieve of Eratosthenes", category: "math", description: "Find all primes up to n by marking composites" },
  { slug: "fast-exponentiation", name: "Fast Exponentiation", category: "math", description: "Compute a^n in O(log n) by squaring" },
  { slug: "newtons-method", name: "Newton's Method", category: "math", description: "Root finding via tangent line approximation" },
  // Signal Processing
  { slug: "dft", name: "Discrete Fourier Transform", category: "signal-processing", description: "Convert signals from time to frequency domain" },
  { slug: "convolution", name: "Convolution", category: "signal-processing", description: "Combine signals via sliding dot product" },
  // Numerical Methods
  { slug: "gaussian-elimination", name: "Gaussian Elimination", category: "numerical", description: "Solve linear systems by row reduction" },
  { slug: "bisection-method", name: "Bisection Method", category: "numerical", description: "Find roots by interval halving" },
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
