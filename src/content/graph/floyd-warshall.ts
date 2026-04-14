import { Algorithm } from "@/lib/types";

const floydWarshall: Algorithm = {
  slug: "floyd-warshall",
  name: "Floyd-Warshall Algorithm",
  category: "graph",
  description:
    "An all-pairs shortest path algorithm using dynamic programming that finds shortest distances between every pair of vertices.",
  timeComplexity: {
    best: "O(V³)",
    average: "O(V³)",
    worst: "O(V³)",
  },
  spaceComplexity: "O(V²)",
  explanation: `The Floyd-Warshall algorithm solves the all-pairs shortest path problem: given a weighted graph, find the shortest path between every pair of vertices. Published by Robert Floyd in 1962, with independent discovery by Stephen Warshall (for transitive closure) and Bernard Roy, it uses a dynamic programming approach with a beautifully simple triple nested loop.

The algorithm maintains a distance matrix where dist[i][j] represents the shortest known distance from vertex i to vertex j. Initially, dist[i][j] equals the weight of the direct edge from i to j (or infinity if no such edge exists), and dist[i][i] = 0. The algorithm then considers each vertex k as a potential intermediate vertex. For each pair (i, j), it checks whether the path from i to j through k is shorter than the current best: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).

The key insight is the order of iteration. The outermost loop iterates over intermediate vertices k from 0 to V-1. After the k-th iteration, dist[i][j] contains the shortest path from i to j using only vertices 0 through k as intermediates. This is the optimal substructure that makes dynamic programming applicable. The correctness proof relies on the fact that any shortest path either passes through vertex k or it doesn't.

Floyd-Warshall can handle negative edge weights (unlike running Dijkstra from each vertex), but not negative cycles. Negative cycles can be detected by checking if any diagonal element dist[i][i] becomes negative after the algorithm runs. The algorithm can also be extended to reconstruct the actual shortest paths by maintaining a predecessor matrix.

The algorithm is widely used in network routing, geographic information systems, and computing transitive closures of relations. Its simplicity and guaranteed O(V³) time make it preferable to running Dijkstra V times when the graph is dense (E ≈ V²), since Dijkstra V times gives O(V·(V+E)·log V). For sparse graphs, Johnson's algorithm (which combines Bellman-Ford and Dijkstra) is more efficient.`,
  pseudocode: `procedure FloydWarshall(graph)
    V = number of vertices
    dist = V × V matrix

    // Initialize distance matrix
    for each vertex i do
        for each vertex j do
            if i == j then
                dist[i][j] = 0
            else if edge (i, j) exists then
                dist[i][j] = weight(i, j)
            else
                dist[i][j] = INFINITY
            end if
        end for
    end for

    // Main algorithm: try each vertex as intermediate
    for k = 0 to V - 1 do
        for i = 0 to V - 1 do
            for j = 0 to V - 1 do
                if dist[i][k] + dist[k][j] < dist[i][j] then
                    dist[i][j] = dist[i][k] + dist[k][j]
                end if
            end for
        end for
    end for

    return dist
end procedure`,
};

export default floydWarshall;
