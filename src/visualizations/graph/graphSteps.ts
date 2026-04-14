import { VisualizationStep, GraphNode, GraphEdge } from "@/lib/types";

// Sample graph layout
const defaultNodes: GraphNode[] = [
  { id: "A", x: 80, y: 80, label: "A" },
  { id: "B", x: 220, y: 50, label: "B" },
  { id: "C", x: 160, y: 180, label: "C" },
  { id: "D", x: 350, y: 80, label: "D" },
  { id: "E", x: 300, y: 200, label: "E" },
  { id: "F", x: 420, y: 250, label: "F" },
];

const defaultEdges: GraphEdge[] = [
  { from: "A", to: "B", weight: 4 },
  { from: "A", to: "C", weight: 2 },
  { from: "B", to: "D", weight: 5 },
  { from: "B", to: "C", weight: 1 },
  { from: "C", to: "E", weight: 8 },
  { from: "D", to: "E", weight: 2 },
  { from: "D", to: "F", weight: 6 },
  { from: "E", to: "F", weight: 3 },
];

const adjacencyList: Record<string, { node: string; weight: number }[]> = {
  A: [{ node: "B", weight: 4 }, { node: "C", weight: 2 }],
  B: [{ node: "A", weight: 4 }, { node: "D", weight: 5 }, { node: "C", weight: 1 }],
  C: [{ node: "A", weight: 2 }, { node: "B", weight: 1 }, { node: "E", weight: 8 }],
  D: [{ node: "B", weight: 5 }, { node: "E", weight: 2 }, { node: "F", weight: 6 }],
  E: [{ node: "C", weight: 8 }, { node: "D", weight: 2 }, { node: "F", weight: 3 }],
  F: [{ node: "D", weight: 6 }, { node: "E", weight: 3 }],
};

function makeGraphState(
  nodeColors: Record<string, string>,
  edgeColors: Record<string, string>,
  distances?: Record<string, string>
) {
  return {
    nodes: defaultNodes.map((n) => ({
      ...n,
      color: nodeColors[n.id] || "unvisited",
      distance: distances?.[n.id],
    })),
    edges: defaultEdges.map((e) => ({
      ...e,
      color: edgeColors[`${e.from}-${e.to}`] || edgeColors[`${e.to}-${e.from}`] || "default",
    })),
  };
}

export function bfsSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const visited = new Set<string>();
  const queue: string[] = ["A"];
  const nodeColors: Record<string, string> = { A: "queued" };
  const edgeColors: Record<string, string> = {};

  steps.push({
    graph: makeGraphState({ A: "start" }, {}),
    description: "BFS: Starting from node A. Add A to the queue.",
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    visited.add(current);
    nodeColors[current] = "current";

    steps.push({
      graph: makeGraphState({ ...nodeColors }, { ...edgeColors }),
      description: `Dequeue ${current}. Processing its neighbors.`,
      codeLine: 5,
    });

    for (const { node: neighbor } of adjacencyList[current]) {
      if (!visited.has(neighbor) && !queue.includes(neighbor)) {
        queue.push(neighbor);
        nodeColors[neighbor] = "queued";
        edgeColors[`${current}-${neighbor}`] = "active";

        steps.push({
          graph: makeGraphState({ ...nodeColors }, { ...edgeColors }),
          description: `Discovered ${neighbor} from ${current}. Added to queue. Queue: [${queue.join(", ")}]`,
          codeLine: 8,
        });
      }
    }

    nodeColors[current] = "visited";
    for (const key of Object.keys(edgeColors)) {
      if (edgeColors[key] === "active") edgeColors[key] = "visited";
    }
  }

  steps.push({
    graph: makeGraphState(nodeColors, edgeColors),
    description: "BFS complete! All reachable nodes have been visited.",
  });

  return steps;
}

export function dfsSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const visited = new Set<string>();
  const nodeColors: Record<string, string> = {};
  const edgeColors: Record<string, string> = {};

  steps.push({
    graph: makeGraphState({ A: "start" }, {}),
    description: "DFS: Starting from node A.",
  });

  function dfs(node: string) {
    visited.add(node);
    nodeColors[node] = "current";

    steps.push({
      graph: makeGraphState({ ...nodeColors }, { ...edgeColors }),
      description: `Visiting ${node}. Exploring its unvisited neighbors.`,
      codeLine: 4,
    });

    for (const { node: neighbor } of adjacencyList[node]) {
      if (!visited.has(neighbor)) {
        edgeColors[`${node}-${neighbor}`] = "active";
        nodeColors[neighbor] = "queued";

        steps.push({
          graph: makeGraphState({ ...nodeColors }, { ...edgeColors }),
          description: `Going deeper: ${node} → ${neighbor}`,
          codeLine: 6,
        });

        dfs(neighbor);

        // Backtrack visual
        nodeColors[node] = "current";
        steps.push({
          graph: makeGraphState({ ...nodeColors }, { ...edgeColors }),
          description: `Backtracking to ${node}`,
          codeLine: 7,
        });
      }
    }

    nodeColors[node] = "visited";
    for (const key of Object.keys(edgeColors)) {
      if (edgeColors[key] === "active") edgeColors[key] = "visited";
    }
  }

  dfs("A");

  steps.push({
    graph: makeGraphState(nodeColors, edgeColors),
    description: "DFS complete! All reachable nodes have been visited.",
  });

  return steps;
}

export function dijkstraSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const dist: Record<string, number> = {};
  const visited = new Set<string>();
  const nodeColors: Record<string, string> = {};
  const edgeColors: Record<string, string> = {};

  for (const node of defaultNodes) {
    dist[node.id] = node.id === "A" ? 0 : Infinity;
  }

  const getDist = () => {
    const d: Record<string, string> = {};
    for (const [k, v] of Object.entries(dist)) {
      d[k] = v === Infinity ? "∞" : String(v);
    }
    return d;
  };

  steps.push({
    graph: makeGraphState({ A: "start" }, {}, getDist()),
    description: "Dijkstra's: Set distance to A=0, all others=∞.",
  });

  for (let i = 0; i < defaultNodes.length; i++) {
    // Find unvisited node with minimum distance
    let minNode = "";
    let minDist = Infinity;
    for (const node of defaultNodes) {
      if (!visited.has(node.id) && dist[node.id] < minDist) {
        minDist = dist[node.id];
        minNode = node.id;
      }
    }

    if (!minNode) break;

    visited.add(minNode);
    nodeColors[minNode] = "current";

    steps.push({
      graph: makeGraphState({ ...nodeColors }, { ...edgeColors }, getDist()),
      description: `Select ${minNode} (distance=${dist[minNode]}) — smallest unvisited distance.`,
      codeLine: 6,
    });

    for (const { node: neighbor, weight } of adjacencyList[minNode]) {
      if (!visited.has(neighbor)) {
        const newDist = dist[minNode] + weight;
        edgeColors[`${minNode}-${neighbor}`] = "active";

        steps.push({
          graph: makeGraphState({ ...nodeColors, [neighbor]: "queued" }, { ...edgeColors }, getDist()),
          description: `Relaxing edge ${minNode}→${neighbor}: ${dist[minNode]}+${weight}=${newDist} vs current ${dist[neighbor] === Infinity ? "∞" : dist[neighbor]}`,
          codeLine: 9,
        });

        if (newDist < dist[neighbor]) {
          dist[neighbor] = newDist;
          steps.push({
            graph: makeGraphState({ ...nodeColors, [neighbor]: "queued" }, { ...edgeColors }, getDist()),
            description: `Updated distance to ${neighbor}: ${newDist}`,
            codeLine: 10,
          });
        }

        edgeColors[`${minNode}-${neighbor}`] = "visited";
      }
    }

    nodeColors[minNode] = "visited";
  }

  steps.push({
    graph: makeGraphState(nodeColors, edgeColors, getDist()),
    description: "Dijkstra's complete! Shortest distances from A computed.",
  });

  return steps;
}
