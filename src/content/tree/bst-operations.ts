import { Algorithm } from "@/lib/types";

const bstOperations: Algorithm = {
  slug: "bst-operations",
  name: "BST Operations",
  category: "tree",
  description:
    "Core operations on a Binary Search Tree including search, insertion, and deletion, which exploit the BST ordering property to achieve efficient data retrieval and modification.",
  timeComplexity: {
    best: "O(log n)",
    average: "O(log n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(n)",
  explanation: `A Binary Search Tree (BST) is a fundamental data structure in computer science that organizes data in a hierarchical manner to enable efficient searching, insertion, and deletion. The defining property of a BST is that for every node, all values in its left subtree are strictly less than the node's value, and all values in its right subtree are strictly greater. This ordering invariant is what makes BSTs powerful -- it allows us to eliminate half of the remaining tree at each step during a search, similar to binary search on a sorted array.

The search operation in a BST starts at the root and compares the target value with the current node's value. If the target is equal to the current value, the search is successful. If the target is less, we recurse into the left subtree; if greater, we recurse into the right subtree. If we reach a null pointer, the value is not in the tree. On a balanced BST with n nodes, this takes O(log n) time since the tree has approximately log n levels and we visit at most one node per level.

Insertion follows a similar path as search. We traverse the tree to find the correct position where the new value should be placed -- that is, the null pointer where a search for the new value would terminate. We then create a new leaf node at that position. This maintains the BST property because the new node is placed exactly where the ordering invariant dictates it should be. Like search, insertion takes O(log n) time on a balanced tree.

Deletion is the most complex of the three core operations because removing a node must preserve the BST property. There are three cases to handle. First, if the node to delete is a leaf (no children), we simply remove it. Second, if the node has exactly one child, we replace the node with its child. Third, and most interesting, if the node has two children, we cannot simply remove it without breaking the tree structure. Instead, we find the node's in-order successor (the smallest value in its right subtree) or in-order predecessor (the largest value in its left subtree), copy that value into the node being deleted, and then recursively delete the successor or predecessor, which is guaranteed to have at most one child.

The worst-case time complexity for all BST operations is O(n), which occurs when the tree degenerates into a linked list. This happens, for example, when elements are inserted in sorted order -- each new element becomes the right child of the previous one, resulting in a tree of height n. To prevent this, self-balancing BST variants like AVL trees and Red-Black trees perform rotations after insertions and deletions to maintain a height of O(log n), guaranteeing O(log n) worst-case performance.

The space complexity of a BST is O(n) to store n nodes. The additional space used by the recursive operations is O(h) for the call stack, where h is the height of the tree (O(log n) for balanced trees, O(n) in the worst case).

BSTs are the foundation for many higher-level data structures and systems. They underlie balanced tree implementations like AVL trees, Red-Black trees, and B-trees (used in databases and file systems). They are also used to implement ordered sets and ordered maps in standard libraries of most programming languages. Understanding BST operations is essential for grasping more advanced data structures and algorithms.`,
  pseudocode: `// Search for a value in the BST
procedure bstSearch(node, target)
    if node is null then
        return null    // Value not found
    end if

    if target == node.value then
        return node
    else if target < node.value then
        return bstSearch(node.left, target)
    else
        return bstSearch(node.right, target)
    end if
end procedure

// Insert a value into the BST
procedure bstInsert(node, value)
    if node is null then
        return new Node(value)
    end if

    if value < node.value then
        node.left = bstInsert(node.left, value)
    else if value > node.value then
        node.right = bstInsert(node.right, value)
    end if

    return node
end procedure

// Delete a value from the BST
procedure bstDelete(node, value)
    if node is null then
        return null
    end if

    if value < node.value then
        node.left = bstDelete(node.left, value)
    else if value > node.value then
        node.right = bstDelete(node.right, value)
    else
        // Found the node to delete
        if node.left is null then
            return node.right
        else if node.right is null then
            return node.left
        end if

        // Node has two children: find in-order successor
        successor = findMin(node.right)
        node.value = successor.value
        node.right = bstDelete(node.right, successor.value)
    end if

    return node
end procedure

procedure findMin(node)
    while node.left is not null do
        node = node.left
    end while
    return node
end procedure`,
};

export default bstOperations;
