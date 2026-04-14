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
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
