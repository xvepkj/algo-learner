"use client";

import dynamic from "next/dynamic";
// Sorting
import { bubbleSortSteps, selectionSortSteps, insertionSortSteps, mergeSortSteps, quickSortSteps, heapSortSteps, countingSortSteps, radixSortSteps, shellSortSteps } from "@/visualizations/sorting/sortingSteps";
// Searching
import { linearSearchSteps, binarySearchSteps, jumpSearchSteps, interpolationSearchSteps } from "@/visualizations/searching/searchingSteps";
// Graph
import { bfsSteps, dfsSteps, dijkstraSteps, bellmanFordSteps, floydWarshallSteps, kruskalSteps, topologicalSortSteps } from "@/visualizations/graph/graphSteps";
// DP
import { fibonacciSteps, knapsackSteps, lcsSteps, editDistanceSteps, coinChangeSteps } from "@/visualizations/dp/dpSteps";
// Greedy
import { activitySelectionSteps, huffmanSteps } from "@/visualizations/greedy/greedySteps";
// Tree
import { bstOperationsSteps, treeTraversalSteps } from "@/visualizations/tree/treeSteps";
// String
import { kmpSteps, rabinKarpSteps, boyerMooreSteps } from "@/visualizations/string/stringSteps";
// Compression
import { lz77Steps, rleSteps, lzwSteps } from "@/visualizations/compression/compressionSteps";
// Backtracking
import { nQueensSteps, sudokuSolverSteps } from "@/visualizations/backtracking/backtrackingSteps";
// Math
import { euclideanGcdSteps, sieveSteps, fastExponentiationSteps, newtonsMethodSteps } from "@/visualizations/math/mathSteps";
// Signal Processing
import { dftSteps, convolutionSteps } from "@/visualizations/signal/signalSteps";
// Numerical Methods
import { gaussianEliminationSteps, bisectionSteps } from "@/visualizations/numerical/numericalSteps";

const SortingVisualization = dynamic(() => import("@/visualizations/sorting/SortingVisualization"), { ssr: false });
const SearchingVisualization = dynamic(() => import("@/visualizations/searching/SearchingVisualization"), { ssr: false });
const GraphVisualization = dynamic(() => import("@/visualizations/graph/GraphVisualization"), { ssr: false });
const DPVisualization = dynamic(() => import("@/visualizations/dp/DPVisualization"), { ssr: false });
const GreedyVisualization = dynamic(() => import("@/visualizations/greedy/GreedyVisualization"), { ssr: false });
const TreeVisualization = dynamic(() => import("@/visualizations/tree/TreeVisualization"), { ssr: false });
const StringVisualization = dynamic(() => import("@/visualizations/string/StringVisualization"), { ssr: false });
const CompressionVisualization = dynamic(() => import("@/visualizations/compression/CompressionVisualization"), { ssr: false });
const BacktrackingVisualization = dynamic(() => import("@/visualizations/backtracking/BacktrackingVisualization"), { ssr: false });
const MathVisualization = dynamic(() => import("@/visualizations/math/MathVisualization"), { ssr: false });
const SignalVisualization = dynamic(() => import("@/visualizations/signal/SignalVisualization"), { ssr: false });
const NumericalVisualization = dynamic(() => import("@/visualizations/numerical/NumericalVisualization"), { ssr: false });

interface VisualizationTabProps {
  slug: string;
}

export default function VisualizationTab({ slug }: VisualizationTabProps) {
  switch (slug) {
    // Sorting
    case "bubble-sort":
      return <SortingVisualization generateSteps={bubbleSortSteps} />;
    case "selection-sort":
      return <SortingVisualization generateSteps={selectionSortSteps} />;
    case "insertion-sort":
      return <SortingVisualization generateSteps={insertionSortSteps} />;
    case "merge-sort":
      return <SortingVisualization generateSteps={mergeSortSteps} />;
    case "quick-sort":
      return <SortingVisualization generateSteps={quickSortSteps} />;
    case "heap-sort":
      return <SortingVisualization generateSteps={heapSortSteps} />;
    case "counting-sort":
      return <SortingVisualization generateSteps={countingSortSteps} />;
    case "radix-sort":
      return <SortingVisualization generateSteps={radixSortSteps} />;
    case "shell-sort":
      return <SortingVisualization generateSteps={shellSortSteps} />;

    // Searching
    case "linear-search":
      return <SearchingVisualization generateSteps={linearSearchSteps} />;
    case "binary-search":
      return <SearchingVisualization generateSteps={binarySearchSteps} />;
    case "jump-search":
      return <SearchingVisualization generateSteps={jumpSearchSteps} />;
    case "interpolation-search":
      return <SearchingVisualization generateSteps={interpolationSearchSteps} />;

    // Graph
    case "bfs":
      return <GraphVisualization generateSteps={bfsSteps} />;
    case "dfs":
      return <GraphVisualization generateSteps={dfsSteps} />;
    case "dijkstra":
      return <GraphVisualization generateSteps={dijkstraSteps} />;
    case "bellman-ford":
      return <GraphVisualization generateSteps={bellmanFordSteps} />;
    case "floyd-warshall":
      return <DPVisualization generateSteps={floydWarshallSteps} />;
    case "kruskal":
      return <GraphVisualization generateSteps={kruskalSteps} />;
    case "topological-sort":
      return <GraphVisualization generateSteps={topologicalSortSteps} />;

    // DP
    case "fibonacci":
      return <DPVisualization generateSteps={fibonacciSteps} />;
    case "knapsack":
      return <DPVisualization generateSteps={knapsackSteps} />;
    case "lcs":
      return <DPVisualization generateSteps={lcsSteps} />;
    case "edit-distance":
      return <DPVisualization generateSteps={editDistanceSteps} />;
    case "coin-change":
      return <DPVisualization generateSteps={coinChangeSteps} />;

    // Greedy
    case "activity-selection":
      return <GreedyVisualization generateSteps={activitySelectionSteps} type="activity" />;
    case "huffman-encoding":
      return <GreedyVisualization generateSteps={huffmanSteps} type="huffman" />;

    // Tree
    case "bst-operations":
      return <TreeVisualization generateSteps={bstOperationsSteps} />;
    case "tree-traversals":
      return <TreeVisualization generateSteps={treeTraversalSteps} />;

    // String
    case "kmp":
      return <StringVisualization generateSteps={kmpSteps} />;
    case "rabin-karp":
      return <StringVisualization generateSteps={rabinKarpSteps} />;
    case "boyer-moore":
      return <StringVisualization generateSteps={boyerMooreSteps} />;

    // Compression
    case "lz77":
      return <CompressionVisualization generateSteps={lz77Steps} />;
    case "rle":
      return <CompressionVisualization generateSteps={rleSteps} />;
    case "lzw":
      return <CompressionVisualization generateSteps={lzwSteps} />;

    // Backtracking
    case "n-queens":
      return <BacktrackingVisualization generateSteps={nQueensSteps} />;
    case "sudoku-solver":
      return <BacktrackingVisualization generateSteps={sudokuSolverSteps} />;

    // Math
    case "euclidean-gcd":
      return <MathVisualization generateSteps={euclideanGcdSteps} />;
    case "sieve-of-eratosthenes":
      return <MathVisualization generateSteps={sieveSteps} />;
    case "fast-exponentiation":
      return <MathVisualization generateSteps={fastExponentiationSteps} />;
    case "newtons-method":
      return <MathVisualization generateSteps={newtonsMethodSteps} />;

    // Signal Processing
    case "dft":
      return <SignalVisualization generateSteps={dftSteps} />;
    case "convolution":
      return <SignalVisualization generateSteps={convolutionSteps} />;

    // Numerical Methods
    case "gaussian-elimination":
      return <NumericalVisualization generateSteps={gaussianEliminationSteps} />;
    case "bisection-method":
      return <NumericalVisualization generateSteps={bisectionSteps} />;

    default:
      return (
        <div className="text-center text-slate-500 dark:text-slate-400 py-12">
          Visualization coming soon for this algorithm.
        </div>
      );
  }
}
