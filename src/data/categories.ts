import { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    id: "searching",
    name: "Searching",
    description: "Algorithms for finding elements in data structures",
    icon: "Search",
  },
  {
    id: "sorting",
    name: "Sorting",
    description: "Algorithms for ordering elements in a collection",
    icon: "ArrowUpDown",
  },
  {
    id: "graph",
    name: "Graph",
    description: "Algorithms for traversing and analyzing graphs",
    icon: "GitBranch",
  },
  {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    description: "Breaking problems into overlapping subproblems",
    icon: "Grid3x3",
  },
  {
    id: "greedy",
    name: "Greedy",
    description: "Making locally optimal choices at each step",
    icon: "Zap",
  },
  {
    id: "tree",
    name: "Tree",
    description: "Algorithms for tree data structures",
    icon: "Network",
  },
  {
    id: "string",
    name: "String",
    description: "Algorithms for string processing and matching",
    icon: "Type",
  },
  {
    id: "compression",
    name: "Compression",
    description: "Algorithms for data compression and encoding",
    icon: "Archive",
  },
  {
    id: "backtracking",
    name: "Backtracking",
    description: "Algorithms that explore all possibilities by trial and error",
    icon: "Undo2",
  },
  {
    id: "math",
    name: "Math",
    description: "Classic mathematical algorithms and number theory",
    icon: "Calculator",
  },
  {
    id: "signal-processing",
    name: "Signal Processing",
    description: "Algorithms for analyzing and transforming signals",
    icon: "Activity",
  },
  {
    id: "numerical",
    name: "Numerical Methods",
    description: "Algorithms for solving numerical and scientific problems",
    icon: "LineChart",
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
