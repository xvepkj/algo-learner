import { Algorithm } from "@/lib/types";

const bfs: Algorithm = {
  slug: "bfs",
  name: "Breadth-First Search",
  category: "graph",
  description:
    "A graph traversal algorithm that explores all vertices at the current depth level before moving to vertices at the next depth level, using a queue data structure.",
  timeComplexity: {
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
  spaceComplexity: "O(V)",
  explanation: `Breadth-First Search (BFS) is one of the most fundamental graph traversal algorithms. It starts at a chosen source vertex and explores all of its immediate neighbors before moving on to the neighbors' neighbors. This level-by-level exploration is what gives the algorithm its name: it searches "broadly" across each depth level before going deeper.

BFS relies on a queue (First-In, First-Out) data structure to keep track of which vertices to visit next. When the algorithm begins, it enqueues the source vertex and marks it as visited. It then enters its main loop: dequeue the front vertex, examine each of its unvisited neighbors, mark them as visited, and enqueue them. This process repeats until the queue is empty, meaning every reachable vertex has been explored.

One of the most important properties of BFS is that it naturally finds the shortest path (in terms of the number of edges) from the source to every other reachable vertex in an unweighted graph. This is because it always processes vertices in order of their distance from the source. Level 0 is the source itself, level 1 contains all vertices one edge away, level 2 contains all vertices two edges away, and so on.

BFS has many practical applications. It is used to find the shortest path in unweighted graphs, to test whether a graph is bipartite, to find connected components, and to perform level-order traversal of trees. In social networks, BFS can discover the degrees of separation between two people. Web crawlers also use BFS-like strategies to discover pages layer by layer from a starting URL.

The time complexity is O(V + E), where V is the number of vertices and E is the number of edges, because every vertex and every edge is examined at most once. The space complexity is O(V) due to the visited set and the queue, which in the worst case can hold all vertices at the widest level of the graph.`,
  pseudocode: `BFS(graph, source):
    create a queue Q
    create a set visited

    enqueue source into Q
    add source to visited

    while Q is not empty:
        vertex = dequeue from Q

        for each neighbor of vertex in graph:
            if neighbor is not in visited:
                add neighbor to visited
                enqueue neighbor into Q`,
};

export default bfs;
