import { Algorithm } from "@/lib/types";

const dijkstra: Algorithm = {
  slug: "dijkstra",
  name: "Dijkstra's Shortest Path",
  category: "graph",
  description:
    "A greedy algorithm that finds the shortest path from a single source vertex to all other vertices in a weighted graph with non-negative edge weights, using a priority queue.",
  timeComplexity: {
    best: "O((V + E) log V)",
    average: "O((V + E) log V)",
    worst: "O((V + E) log V)",
  },
  spaceComplexity: "O(V)",
  explanation: `Dijkstra's algorithm, published by Edsger W. Dijkstra in 1959, is one of the most celebrated algorithms in computer science. It solves the single-source shortest path problem for graphs with non-negative edge weights: given a starting vertex, it finds the shortest path (by total weight) from that vertex to every other vertex in the graph.

The algorithm maintains a distance table that records the shortest known distance from the source to each vertex. Initially, the source distance is set to 0 and all other distances are set to infinity. A priority queue (min-heap) is used to always process the vertex with the smallest tentative distance next. This greedy choice is what drives the algorithm's correctness: once a vertex is extracted from the priority queue, its shortest distance is finalized and will never change.

In each iteration, the algorithm extracts the vertex with the minimum distance from the priority queue and examines all of its outgoing edges. For each neighbor, it calculates a candidate distance equal to the current vertex's distance plus the edge weight. If this candidate distance is less than the neighbor's recorded distance, the algorithm updates the neighbor's distance and inserts it into the priority queue. This process is called "relaxation" because it relaxes the upper bound on the shortest distance to that neighbor.

A critical requirement is that all edge weights must be non-negative. If negative weights are present, a vertex that has already been finalized could later be reached via a shorter path, violating the greedy assumption. For graphs with negative edges (but no negative cycles), the Bellman-Ford algorithm should be used instead.

Dijkstra's algorithm has widespread real-world applications. It powers GPS navigation and routing in road networks, where vertices represent intersections and edge weights represent travel times or distances. It is used in network routing protocols such as OSPF (Open Shortest Path First) to find optimal packet paths. It also appears in game development for pathfinding, in robotics for motion planning, and in airline scheduling for finding minimum-cost routes.

With a binary heap priority queue, the time complexity is O((V + E) log V), where each of the V extract-min operations and up to E decrease-key operations costs O(log V). Using a Fibonacci heap, the complexity can be reduced to O(V log V + E), though in practice binary heaps tend to be faster due to lower constant factors. The space complexity is O(V) for the distance table, the visited set, and the priority queue.`,
  pseudocode: `Dijkstra(graph, source):
    create a priority queue PQ
    create a map dist    // vertex -> shortest distance
    create a set visited

    for each vertex v in graph:
        dist[v] = INFINITY
    dist[source] = 0

    insert (0, source) into PQ

    while PQ is not empty:
        (d, u) = extract-min from PQ

        if u is in visited:
            continue
        add u to visited

        for each (neighbor, weight) of u in graph:
            if neighbor is not in visited:
                newDist = dist[u] + weight

                if newDist < dist[neighbor]:
                    dist[neighbor] = newDist
                    insert (newDist, neighbor) into PQ

    return dist`,
};

export default dijkstra;
