import { Algorithm } from "@/lib/types";

const bellmanFord: Algorithm = {
  slug: "bellman-ford",
  name: "Bellman-Ford Algorithm",
  category: "graph",
  description:
    "Single-source shortest paths algorithm that handles negative edge weights and detects negative cycles.",
  timeComplexity: {
    best: "O(V·E)",
    average: "O(V·E)",
    worst: "O(V·E)",
  },
  spaceComplexity: "O(V)",
  explanation: `The Bellman-Ford algorithm computes shortest paths from a single source vertex to all other vertices in a weighted directed graph. Unlike Dijkstra's algorithm, it can handle graphs with negative edge weights, making it more versatile at the cost of higher time complexity. It was developed independently by Richard Bellman (1958) and Lester Ford Jr. (1956), with contributions from Edward Moore (1957).

The algorithm works by iterating through all edges V-1 times (where V is the number of vertices). In each iteration, it attempts to "relax" every edge: for an edge (u, v) with weight w, if the distance to v through u is shorter than the current known distance to v, the distance is updated. After V-1 iterations, all shortest paths of at most V-1 edges have been found, which is sufficient because any shortest path in a graph without negative cycles uses at most V-1 edges.

A crucial feature of Bellman-Ford is its ability to detect negative-weight cycles — cycles whose total edge weight is negative. After V-1 relaxation iterations, one additional pass is performed. If any edge can still be relaxed, a negative cycle exists (because shortest paths would keep decreasing indefinitely by going around the cycle). This detection capability is essential in financial applications for finding arbitrage opportunities in currency exchange.

The time complexity of O(V·E) is higher than Dijkstra's O((V+E) log V) with a binary heap, but Bellman-Ford's ability to handle negative weights makes it necessary in certain applications. An optimization: if no relaxation occurs in an entire pass, the algorithm can terminate early since all shortest paths have been found.

Bellman-Ford is the foundation of the distance-vector routing protocol used in computer networks (notably the Routing Information Protocol, or RIP). Each router maintains a distance vector to all destinations and periodically shares it with neighbors, effectively performing distributed Bellman-Ford relaxations. The algorithm is also used in network flow problems and as a subroutine in Johnson's algorithm for all-pairs shortest paths.`,
  pseudocode: `procedure BellmanFord(graph, source)
    V = number of vertices
    dist = array of size V, initialized to INFINITY
    dist[source] = 0

    // Relax all edges V - 1 times
    for i = 1 to V - 1 do
        for each edge (u, v, weight) in graph do
            if dist[u] + weight < dist[v] then
                dist[v] = dist[u] + weight
            end if
        end for
    end for

    // Check for negative-weight cycles
    for each edge (u, v, weight) in graph do
        if dist[u] + weight < dist[v] then
            report "Negative cycle detected"
            return error
        end if
    end for

    return dist
end procedure`,
};

export default bellmanFord;
