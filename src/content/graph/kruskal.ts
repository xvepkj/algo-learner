import { Algorithm } from "@/lib/types";

const kruskal: Algorithm = {
  slug: "kruskal",
  name: "Kruskal's Algorithm",
  category: "graph",
  description:
    "A greedy algorithm that finds the minimum spanning tree by sorting edges and adding them if they don't create a cycle, using Union-Find.",
  timeComplexity: {
    best: "O(E log E)",
    average: "O(E log E)",
    worst: "O(E log E)",
  },
  spaceComplexity: "O(V)",
  explanation: `Kruskal's algorithm finds a minimum spanning tree (MST) for a connected, weighted, undirected graph. A minimum spanning tree connects all vertices with the minimum total edge weight while using exactly V-1 edges and forming no cycles. The algorithm was published by Joseph Kruskal in 1956 and is one of the most elegant examples of a greedy algorithm.

The approach is straightforward: sort all edges by weight in ascending order, then process each edge. For each edge, check if adding it to the MST would create a cycle. If not, include it; if so, discard it. The algorithm terminates when V-1 edges have been added (forming a spanning tree) or all edges have been considered.

The efficiency of cycle detection is the critical implementation detail. A naive approach of checking for cycles via BFS/DFS at each step would be slow. Instead, Kruskal's algorithm uses the Union-Find (Disjoint Set Union) data structure, which supports near-constant-time operations: Find determines which component a vertex belongs to, and Union merges two components. With path compression and union by rank optimizations, these operations run in O(α(n)) amortized time, where α is the inverse Ackermann function — effectively constant.

The total time complexity is dominated by the initial sort: O(E log E). Since E ≤ V², this is equivalent to O(E log V). The Union-Find operations over E edges contribute O(E · α(V)), which is practically O(E). Kruskal's algorithm is particularly efficient for sparse graphs where E is much smaller than V².

Minimum spanning trees have numerous applications: network design (connecting cities with minimum cable), circuit design, cluster analysis, approximation algorithms for NP-hard problems (like the Travelling Salesman Problem), and image segmentation. Kruskal's algorithm competes with Prim's algorithm — Kruskal is better for sparse graphs (since it's edge-centric), while Prim is better for dense graphs (since it's vertex-centric with a priority queue).`,
  pseudocode: `procedure Kruskal(graph)
    edges = all edges of graph, sorted by weight
    mst = empty set
    parent = array where parent[i] = i (each vertex is its own set)
    rank = array of zeros

    for each edge (u, v, weight) in sorted edges do
        rootU = Find(parent, u)
        rootV = Find(parent, v)

        if rootU ≠ rootV then
            add (u, v, weight) to mst
            Union(parent, rank, rootU, rootV)

            if |mst| == V - 1 then
                break    // MST complete
            end if
        end if
    end for

    return mst
end procedure

procedure Find(parent, x)
    if parent[x] ≠ x then
        parent[x] = Find(parent, parent[x])  // Path compression
    return parent[x]
end procedure

procedure Union(parent, rank, x, y)
    if rank[x] < rank[y] then
        parent[x] = y
    else if rank[x] > rank[y] then
        parent[y] = x
    else
        parent[y] = x
        rank[x] = rank[x] + 1
    end if
end procedure`,
};

export default kruskal;
