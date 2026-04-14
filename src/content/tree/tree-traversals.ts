import { Algorithm } from "@/lib/types";

const treeTraversals: Algorithm = {
  slug: "tree-traversals",
  name: "Tree Traversals",
  category: "tree",
  description:
    "Systematic methods for visiting every node in a binary tree exactly once, including depth-first approaches (in-order, pre-order, post-order) and breadth-first (level-order) traversal.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(n)",
  explanation: `Tree traversal is the process of visiting every node in a tree data structure exactly once in a systematic order. Since trees are non-linear data structures, there is no single natural way to iterate through all elements as there is with arrays or linked lists. Instead, there are several well-defined traversal strategies, each producing a different ordering of the nodes and serving different purposes.

The four primary traversal methods for binary trees are in-order, pre-order, post-order (all depth-first), and level-order (breadth-first). Understanding when and why to use each one is fundamental to working with trees effectively.

In-order traversal visits the left subtree first, then the current node, and finally the right subtree (Left, Node, Right). For a Binary Search Tree, in-order traversal visits nodes in ascending sorted order. This makes it invaluable for tasks like printing BST elements in order, validating the BST property, or converting a BST to a sorted array. The recursive implementation is elegant: recursively traverse the left subtree, process the current node, then recursively traverse the right subtree.

Pre-order traversal visits the current node first, then the left subtree, and finally the right subtree (Node, Left, Right). This traversal is useful for creating a copy of the tree, since processing the root before its children naturally reconstructs the tree structure. It is also used to generate a prefix expression from an expression tree and for serializing a tree to a file or stream (the tree can be reconstructed from its pre-order sequence if additional information like null markers is included).

Post-order traversal visits the left subtree, then the right subtree, and finally the current node (Left, Right, Node). This is the natural choice when the operation on a node depends on the results from its children. Common use cases include computing the height or size of a tree, evaluating expression trees (where operators are internal nodes and operands are leaves), deleting or freeing a tree (children must be freed before their parent), and calculating directory sizes in a file system.

Level-order traversal (breadth-first) visits all nodes at depth 0, then all at depth 1, then depth 2, and so on, processing nodes level by level from left to right. Unlike the depth-first methods, level-order traversal uses a queue rather than recursion or a stack. We start by enqueuing the root. Then, while the queue is not empty, we dequeue a node, process it, and enqueue its left and right children. Level-order traversal is useful for printing the tree level by level, finding the minimum depth of the tree, connecting nodes at the same level, and any problem where proximity to the root matters.

All four traversals visit every node exactly once, giving a time complexity of O(n). The space complexity depends on the tree shape. For the depth-first traversals (using recursion), the call stack depth equals the tree height -- O(log n) for balanced trees and O(n) for skewed trees. Level-order traversal uses a queue that can hold up to O(n) nodes in the worst case (the widest level of a complete binary tree holds roughly n/2 nodes). Therefore, the space complexity is O(n) in the worst case for all methods.

Iterative implementations of depth-first traversals use an explicit stack instead of the call stack, which can be important in environments with limited stack space. Morris Traversal is an advanced technique that achieves O(1) extra space for in-order and pre-order traversals by temporarily modifying the tree structure using threaded pointers, then restoring it.`,
  pseudocode: `// In-order Traversal (Left, Node, Right)
procedure inOrder(node)
    if node is null then return
    inOrder(node.left)
    visit(node)
    inOrder(node.right)
end procedure

// Pre-order Traversal (Node, Left, Right)
procedure preOrder(node)
    if node is null then return
    visit(node)
    preOrder(node.left)
    preOrder(node.right)
end procedure

// Post-order Traversal (Left, Right, Node)
procedure postOrder(node)
    if node is null then return
    postOrder(node.left)
    postOrder(node.right)
    visit(node)
end procedure

// Level-order Traversal (Breadth-First)
procedure levelOrder(root)
    if root is null then return

    queue = new Queue()
    enqueue(queue, root)

    while queue is not empty do
        node = dequeue(queue)
        visit(node)

        if node.left is not null then
            enqueue(queue, node.left)
        end if
        if node.right is not null then
            enqueue(queue, node.right)
        end if
    end while
end procedure`,
};

export default treeTraversals;
