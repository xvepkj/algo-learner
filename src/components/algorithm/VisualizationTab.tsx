"use client";

import dynamic from "next/dynamic";
import { bubbleSortSteps, selectionSortSteps, insertionSortSteps, mergeSortSteps, quickSortSteps, heapSortSteps } from "@/visualizations/sorting/sortingSteps";
import { linearSearchSteps, binarySearchSteps } from "@/visualizations/searching/searchingSteps";
import { bfsSteps, dfsSteps, dijkstraSteps } from "@/visualizations/graph/graphSteps";
import { fibonacciSteps, knapsackSteps } from "@/visualizations/dp/dpSteps";
import { activitySelectionSteps, huffmanSteps } from "@/visualizations/greedy/greedySteps";
import { bstOperationsSteps, treeTraversalSteps } from "@/visualizations/tree/treeSteps";
import { kmpSteps } from "@/visualizations/string/stringSteps";

const SortingVisualization = dynamic(() => import("@/visualizations/sorting/SortingVisualization"), { ssr: false });
const SearchingVisualization = dynamic(() => import("@/visualizations/searching/SearchingVisualization"), { ssr: false });
const GraphVisualization = dynamic(() => import("@/visualizations/graph/GraphVisualization"), { ssr: false });
const DPVisualization = dynamic(() => import("@/visualizations/dp/DPVisualization"), { ssr: false });
const GreedyVisualization = dynamic(() => import("@/visualizations/greedy/GreedyVisualization"), { ssr: false });
const TreeVisualization = dynamic(() => import("@/visualizations/tree/TreeVisualization"), { ssr: false });
const StringVisualization = dynamic(() => import("@/visualizations/string/StringVisualization"), { ssr: false });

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

    // Searching
    case "linear-search":
      return <SearchingVisualization generateSteps={linearSearchSteps} />;
    case "binary-search":
      return <SearchingVisualization generateSteps={binarySearchSteps} />;

    // Graph
    case "bfs":
      return <GraphVisualization generateSteps={bfsSteps} />;
    case "dfs":
      return <GraphVisualization generateSteps={dfsSteps} />;
    case "dijkstra":
      return <GraphVisualization generateSteps={dijkstraSteps} />;

    // DP
    case "fibonacci":
      return <DPVisualization generateSteps={fibonacciSteps} />;
    case "knapsack":
      return <DPVisualization generateSteps={knapsackSteps} />;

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

    default:
      return (
        <div className="text-center text-slate-500 dark:text-slate-400 py-12">
          Visualization coming soon for this algorithm.
        </div>
      );
  }
}
