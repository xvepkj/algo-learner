import { Algorithm } from "@/lib/types";

const dfs: Algorithm = {
  slug: "dfs",
  name: "Depth-First Search",
  category: "graph",
  description:
    "A graph traversal algorithm that explores as far as possible along each branch before backtracking, using a stack data structure or recursion.",
  timeComplexity: {
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
  spaceComplexity: "O(V)",
  explanation: `Depth-First Search (DFS) is a fundamental graph traversal algorithm that takes the opposite approach to BFS. Instead of exploring all neighbors at the current depth before going deeper, DFS dives as deep as possible along a single path before backtracking. It follows each branch to its end before trying the next branch, which is why it is called "depth-first."

DFS can be implemented using either recursion or an explicit stack. In the recursive version, the algorithm visits a vertex, marks it as visited, and then recursively visits each of its unvisited neighbors. The call stack naturally handles the backtracking. In the iterative version, a stack replaces the call stack: push the source vertex, then repeatedly pop a vertex, and if it has not been visited, mark it and push all its unvisited neighbors onto the stack.

Unlike BFS, DFS does not guarantee the shortest path in an unweighted graph. The path it finds depends on the order in which neighbors are explored. However, DFS has properties that make it uniquely valuable. It can classify edges into tree edges, back edges, forward edges, and cross edges. The presence of back edges, for instance, indicates that the graph contains a cycle. This makes DFS the backbone of cycle detection algorithms.

DFS is the foundation for many important graph algorithms. Topological sorting of directed acyclic graphs relies on DFS by recording the finish order of vertices. Finding strongly connected components in directed graphs (Tarjan's and Kosaraju's algorithms) depends on DFS. It is also used to solve maze problems, generate mazes, detect biconnected components, and find articulation points and bridges in graphs.

The time complexity is O(V + E), identical to BFS, because every vertex and edge is examined at most once. The space complexity is O(V) in the worst case, accounting for the visited set and the recursion stack (or explicit stack), which can grow as deep as the number of vertices in a graph shaped like a long chain.`,
  pseudocode: `DFS(graph, source):
    create a stack S
    create a set visited

    push source onto S

    while S is not empty:
        vertex = pop from S

        if vertex is not in visited:
            add vertex to visited

            for each neighbor of vertex in graph:
                if neighbor is not in visited:
                    push neighbor onto S


DFS_Recursive(graph, vertex, visited):
    add vertex to visited

    for each neighbor of vertex in graph:
        if neighbor is not in visited:
            DFS_Recursive(graph, neighbor, visited)`,
};

export default dfs;
