export type CategoryId =
  | "searching"
  | "sorting"
  | "graph"
  | "dynamic-programming"
  | "greedy"
  | "tree"
  | "string"
  | "compression"
  | "backtracking"
  | "math"
  | "signal-processing"
  | "numerical";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
}

export interface Algorithm {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  explanation: string;
  pseudocode: string;
}

export interface VisualizationStep {
  array?: number[];
  highlights?: Record<number, string>; // index -> color key
  labels?: Record<number, string>; // index -> label text
  graph?: GraphState;
  table?: (string | number)[][];
  tree?: TreeNodeState | null;
  description: string;
  codeLine?: number;
}

export interface GraphState {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  label: string;
  color?: string;
  distance?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  color?: string;
  directed?: boolean;
}

export interface TreeNodeState {
  value: string | number;
  color?: string;
  left?: TreeNodeState | null;
  right?: TreeNodeState | null;
}

export interface AnimationState {
  steps: VisualizationStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number; // ms per step
}
