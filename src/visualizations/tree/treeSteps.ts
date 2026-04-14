import { VisualizationStep, TreeNodeState } from "@/lib/types";

interface BSTNode {
  value: number;
  left: BSTNode | null;
  right: BSTNode | null;
}

function toTreeState(node: BSTNode | null, highlight?: number, highlightColor?: string): TreeNodeState | null {
  if (!node) return null;
  return {
    value: node.value,
    color: node.value === highlight ? (highlightColor || "active") : undefined,
    left: toTreeState(node.left, highlight, highlightColor),
    right: toTreeState(node.right, highlight, highlightColor),
  };
}

function insertBST(root: BSTNode | null, value: number): BSTNode {
  if (!root) return { value, left: null, right: null };
  if (value < root.value) root.left = insertBST(root.left, value);
  else root.right = insertBST(root.right, value);
  return root;
}

export function bstOperationsSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  let root: BSTNode | null = null;
  const insertOrder = [50, 30, 70, 20, 40, 60, 80];

  steps.push({
    tree: { value: "Empty", color: "default", left: null, right: null },
    description: `BST Operations: Inserting values [${insertOrder.join(", ")}] one by one.`,
  });

  for (const val of insertOrder) {
    // Show search path
    let current = root;
    while (current) {
      steps.push({
        tree: toTreeState(root, current.value, "comparing")!,
        description: `Insert ${val}: comparing with ${current.value}. Go ${val < current.value ? "left" : "right"}.`,
        codeLine: 3,
      });
      current = val < current.value ? current.left : current.right;
    }

    root = insertBST(root, val);
    steps.push({
      tree: toTreeState(root, val, "inserted")!,
      description: `Inserted ${val} into the BST.`,
      codeLine: 5,
    });
  }

  // Search for a value
  const searchVal = 40;
  let current: BSTNode | null = root;
  steps.push({
    tree: toTreeState(root)!,
    description: `Now searching for ${searchVal} in the BST.`,
  });

  while (current) {
    steps.push({
      tree: toTreeState(root, current.value, "active")!,
      description: `Search ${searchVal}: at node ${current.value}. ${current.value === searchVal ? "Found!" : searchVal < current.value ? "Go left." : "Go right."}`,
      codeLine: 8,
    });
    if (current.value === searchVal) {
      steps.push({
        tree: toTreeState(root, current.value, "found")!,
        description: `Found ${searchVal} in the BST!`,
      });
      break;
    }
    current = searchVal < current.value ? current.left : current.right;
  }

  return steps;
}

export function treeTraversalSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];

  // Build a fixed tree
  const root: BSTNode = {
    value: 50,
    left: {
      value: 30,
      left: { value: 20, left: null, right: null },
      right: { value: 40, left: null, right: null },
    },
    right: {
      value: 70,
      left: { value: 60, left: null, right: null },
      right: { value: 80, left: null, right: null },
    },
  };

  steps.push({
    tree: toTreeState(root)!,
    description: "Tree Traversals: We'll demonstrate in-order, pre-order, and post-order.",
  });

  // In-order traversal
  const inOrder: number[] = [];
  function inOrderTraversal(node: BSTNode | null) {
    if (!node) return;
    inOrderTraversal(node.left);
    inOrder.push(node.value);
    steps.push({
      tree: toTreeState(root, node.value, "visited")!,
      description: `In-order: Visit ${node.value}. Order so far: [${inOrder.join(", ")}]`,
      codeLine: 3,
    });
    inOrderTraversal(node.right);
  }

  steps.push({
    tree: toTreeState(root)!,
    description: "In-order traversal (Left → Root → Right):",
  });
  inOrderTraversal(root);

  // Pre-order traversal
  const preOrder: number[] = [];
  function preOrderTraversal(node: BSTNode | null) {
    if (!node) return;
    preOrder.push(node.value);
    steps.push({
      tree: toTreeState(root, node.value, "active")!,
      description: `Pre-order: Visit ${node.value}. Order so far: [${preOrder.join(", ")}]`,
      codeLine: 7,
    });
    preOrderTraversal(node.left);
    preOrderTraversal(node.right);
  }

  steps.push({
    tree: toTreeState(root)!,
    description: "Pre-order traversal (Root → Left → Right):",
  });
  preOrderTraversal(root);

  // Post-order traversal
  const postOrder: number[] = [];
  function postOrderTraversal(node: BSTNode | null) {
    if (!node) return;
    postOrderTraversal(node.left);
    postOrderTraversal(node.right);
    postOrder.push(node.value);
    steps.push({
      tree: toTreeState(root, node.value, "comparing")!,
      description: `Post-order: Visit ${node.value}. Order so far: [${postOrder.join(", ")}]`,
      codeLine: 11,
    });
  }

  steps.push({
    tree: toTreeState(root)!,
    description: "Post-order traversal (Left → Right → Root):",
  });
  postOrderTraversal(root);

  steps.push({
    tree: toTreeState(root)!,
    description: `All traversals complete! In-order: [${inOrder.join(",")}] | Pre-order: [${preOrder.join(",")}] | Post-order: [${postOrder.join(",")}]`,
  });

  return steps;
}
