import { Algorithm } from "@/lib/types";

const topologicalSort: Algorithm = {
  slug: "topological-sort",
  name: "Topological Sort",
  category: "graph",
  description:
    "Linear ordering of vertices in a directed acyclic graph (DAG) such that for every edge u→v, u appears before v.",
  timeComplexity: {
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
  spaceComplexity: "O(V)",
  explanation: `Topological sorting produces a linear ordering of the vertices of a directed acyclic graph (DAG) such that for every directed edge (u, v), vertex u comes before vertex v in the ordering. Not every graph has a topological ordering — it exists if and only if the graph is a DAG (has no directed cycles). A DAG can have multiple valid topological orderings.

Kahn's algorithm (1962) uses a BFS-based approach. It first computes the in-degree of every vertex (the number of incoming edges). Vertices with in-degree 0 have no dependencies and can be processed first. These are added to a queue. The algorithm repeatedly dequeues a vertex, adds it to the result, and decrements the in-degree of all its neighbors. Any neighbor whose in-degree drops to 0 is enqueued. If all vertices are processed, the result is a valid topological ordering; if some vertices remain unprocessed, the graph contains a cycle.

An alternative DFS-based approach runs depth-first search and records vertices in reverse order of their finish times (when all descendants have been visited). Vertices that finish later appear earlier in the topological order, because a vertex finishes only after all vertices reachable from it have finished. This approach is slightly more concise but doesn't detect cycles as naturally.

Topological sort is fundamental to dependency resolution. Build systems like Make and Gradle use it to determine the correct order to compile source files. Package managers use it to resolve installation order for dependencies. Course scheduling systems use it to ensure prerequisites are satisfied. Task scheduling in project management (critical path method) relies on topological ordering. Compiler optimization uses it for instruction scheduling.

The algorithm runs in O(V + E) time — it visits each vertex and edge exactly once. This makes it optimal for any algorithm that must examine the entire graph. The space complexity is O(V) for the in-degree array, queue, and result list. The algorithm extends naturally to weighted DAGs for computing longest/shortest paths.`,
  pseudocode: `// Kahn's Algorithm (BFS-based)
procedure TopologicalSort(graph)
    V = number of vertices
    inDegree = array of size V, initialized to 0
    result = empty list

    // Compute in-degrees
    for each vertex u in graph do
        for each neighbor v of u do
            inDegree[v] = inDegree[v] + 1
        end for
    end for

    // Enqueue vertices with in-degree 0
    queue = empty queue
    for each vertex v do
        if inDegree[v] == 0 then
            enqueue v into queue
        end if
    end for

    // Process vertices
    while queue is not empty do
        u = dequeue from queue
        append u to result

        for each neighbor v of u do
            inDegree[v] = inDegree[v] - 1
            if inDegree[v] == 0 then
                enqueue v into queue
            end if
        end for
    end while

    if length(result) ≠ V then
        report "Graph has a cycle — no topological ordering"
    end if

    return result
end procedure`,
};

export default topologicalSort;
