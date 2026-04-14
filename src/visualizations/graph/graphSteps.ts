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

export function bellmanFordSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const dist: Record<string, number> = {};
  const nodeColors: Record<string, string> = {};
  const edgeColors: Record<string, string> = {};
  for (const node of defaultNodes) dist[node.id] = node.id === "A" ? 0 : Infinity;

  const getDist = () => {
    const d: Record<string, string> = {};
    for (const [k, v] of Object.entries(dist)) d[k] = v === Infinity ? "∞" : String(v);
    return d;
  };

  const allEdges = defaultEdges.flatMap(e => [
    { from: e.from, to: e.to, weight: e.weight! },
    { from: e.to, to: e.from, weight: e.weight! },
  ]);

  steps.push({ graph: makeGraphState({ A: "start" }, {}, getDist()), description: "Bellman-Ford: dist[A]=0, others=∞. Relax all edges V-1 times." });

  const V = defaultNodes.length;
  for (let i = 0; i < V - 1; i++) {
    let updated = false;
    for (const edge of allEdges) {
      if (dist[edge.from] !== Infinity && dist[edge.from] + edge.weight < dist[edge.to]) {
        dist[edge.to] = dist[edge.from] + edge.weight;
        updated = true;
        edgeColors[`${edge.from}-${edge.to}`] = "active";
        nodeColors[edge.to] = "queued";
        steps.push({ graph: makeGraphState({ ...nodeColors }, { ...edgeColors }, getDist()), description: `Pass ${i + 1}: Relax ${edge.from}→${edge.to}: ${dist[edge.to]}`, codeLine: 5 });
        edgeColors[`${edge.from}-${edge.to}`] = "visited";
        nodeColors[edge.to] = "visited";
      }
    }
    if (!updated) break;
  }

  steps.push({ graph: makeGraphState(nodeColors, edgeColors, getDist()), description: "Bellman-Ford complete!" });
  return steps;
}

export function floydWarshallSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const ids = defaultNodes.map(n => n.id);
  const V = ids.length;
  const dist: number[][] = Array.from({ length: V }, () => new Array(V).fill(Infinity));
  for (let i = 0; i < V; i++) dist[i][i] = 0;
  for (const edge of defaultEdges) {
    const i = ids.indexOf(edge.from), j = ids.indexOf(edge.to);
    dist[i][j] = edge.weight!;
    dist[j][i] = edge.weight!;
  }

  const makeTable = () => {
    const header: (string | number)[] = ["→", ...ids];
    const rows: (string | number)[][] = [header];
    for (let i = 0; i < V; i++) rows.push([ids[i], ...dist[i].map(d => d === Infinity ? "∞" : d)]);
    return rows;
  };

  steps.push({ table: makeTable(), graph: makeGraphState({}, {}), description: "Floyd-Warshall: Initial distance matrix." });

  for (let k = 0; k < V; k++) {
    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
          const h: Record<number, string> = {};
          h[(i + 1) * 100 + (j + 1)] = "active";
          steps.push({ table: makeTable(), highlights: h, graph: makeGraphState({ [ids[k]]: "current" }, {}), description: `k=${ids[k]}: dist[${ids[i]}][${ids[j]}] updated to ${dist[i][j]}`, codeLine: 7 });
        }
      }
    }
  }

  steps.push({ table: makeTable(), description: "Floyd-Warshall complete! All-pairs shortest distances computed." });
  return steps;
}

export function kruskalSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const nodeColors: Record<string, string> = {};
  const edgeColors: Record<string, string> = {};
  const parent: Record<string, string> = {};
  for (const node of defaultNodes) parent[node.id] = node.id;

  function find(x: string): string {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  }

  const sortedEdges = [...defaultEdges].sort((a, b) => (a.weight || 0) - (b.weight || 0));
  steps.push({ graph: makeGraphState({}, {}), description: `Kruskal's: Edges sorted: ${sortedEdges.map(e => `${e.from}-${e.to}(${e.weight})`).join(", ")}` });

  let mstWeight = 0, mstEdges = 0;
  for (const edge of sortedEdges) {
    const rootA = find(edge.from), rootB = find(edge.to);
    edgeColors[`${edge.from}-${edge.to}`] = "active";
    steps.push({ graph: makeGraphState({ ...nodeColors, [edge.from]: "queued", [edge.to]: "queued" }, { ...edgeColors }), description: `Edge ${edge.from}-${edge.to} (w=${edge.weight})`, codeLine: 4 });

    if (rootA !== rootB) {
      parent[rootA] = rootB;
      mstWeight += edge.weight || 0;
      mstEdges++;
      edgeColors[`${edge.from}-${edge.to}`] = "visited";
      nodeColors[edge.from] = "visited";
      nodeColors[edge.to] = "visited";
      steps.push({ graph: makeGraphState({ ...nodeColors }, { ...edgeColors }), description: `Added! MST weight: ${mstWeight}`, codeLine: 6 });
    } else {
      edgeColors[`${edge.from}-${edge.to}`] = "default";
      steps.push({ graph: makeGraphState({ ...nodeColors }, { ...edgeColors }), description: `Rejected: would create cycle.`, codeLine: 8 });
    }
    if (mstEdges === defaultNodes.length - 1) break;
  }

  steps.push({ graph: makeGraphState(nodeColors, edgeColors), description: `Kruskal's complete! MST weight: ${mstWeight}` });
  return steps;
}

export function topologicalSortSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const dagAdj: Record<string, string[]> = { A: ["B", "C"], B: ["D"], C: ["D", "E"], D: ["F"], E: ["F"], F: [] };
  const inDegree: Record<string, number> = { A: 0, B: 1, C: 1, D: 2, E: 1, F: 2 };
  const nodeColors: Record<string, string> = {};
  const edgeColors: Record<string, string> = {};
  const result: string[] = [];
  const directedEdges = defaultEdges.map(e => ({ ...e, directed: true }));

  steps.push({
    graph: { nodes: defaultNodes.map(n => ({ ...n, color: "unvisited", distance: `in:${inDegree[n.id]}` })), edges: directedEdges },
    description: "Topological Sort (Kahn's): Start with in-degree 0 nodes.",
  });

  const queue: string[] = Object.keys(inDegree).filter(id => inDegree[id] === 0);

  while (queue.length > 0) {
    const u = queue.shift()!;
    result.push(u);
    nodeColors[u] = "visited";
    steps.push({
      graph: { nodes: defaultNodes.map(n => ({ ...n, color: nodeColors[n.id] || (queue.includes(n.id) ? "queued" : "unvisited"), distance: `in:${inDegree[n.id]}` })), edges: directedEdges.map(e => ({ ...e, color: edgeColors[`${e.from}-${e.to}`] || "default" })) },
      description: `Process ${u}. Order: [${result.join(", ")}]`, codeLine: 6,
    });

    for (const v of dagAdj[u]) {
      inDegree[v]--;
      edgeColors[`${u}-${v}`] = "visited";
      if (inDegree[v] === 0) queue.push(v);
      steps.push({
        graph: { nodes: defaultNodes.map(n => ({ ...n, color: nodeColors[n.id] || (queue.includes(n.id) ? "queued" : "unvisited"), distance: `in:${inDegree[n.id]}` })), edges: directedEdges.map(e => ({ ...e, color: edgeColors[`${e.from}-${e.to}`] || "default" })) },
        description: `${u}→${v}: in-degree of ${v} = ${inDegree[v]}${inDegree[v] === 0 ? " → queued" : ""}`, codeLine: 8,
      });
    }
  }

  steps.push({
    graph: { nodes: defaultNodes.map(n => ({ ...n, color: "visited" })), edges: directedEdges.map(e => ({ ...e, color: "visited" })) },
    description: `Topological Sort complete! Order: [${result.join(", ")}]`,
  });
  return steps;
}
