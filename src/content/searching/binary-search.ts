import { Algorithm } from "@/lib/types";

const binarySearch: Algorithm = {
  slug: "binary-search",
  name: "Binary Search",
  category: "searching",
  description:
    "An efficient search algorithm that repeatedly divides a sorted collection in half, eliminating half of the remaining elements with each comparison.",
  timeComplexity: {
    best: "O(1)",
    average: "O(log n)",
    worst: "O(log n)",
  },
  spaceComplexity: "O(1)",
  explanation: `Binary search is a highly efficient algorithm for finding a target value within a sorted collection. It works on the divide-and-conquer principle: by comparing the target to the middle element of the collection, it can eliminate half of the remaining elements in a single step. This makes it dramatically faster than linear search for large datasets.

The algorithm maintains two pointers, "low" and "high", which define the current search range. On each iteration it calculates the middle index and compares the middle element to the target. If the middle element equals the target, the search is complete. If the target is less than the middle element, the search continues in the left half by setting "high" to one below the middle index. If the target is greater, the search continues in the right half by setting "low" to one above the middle index. The process repeats until the target is found or "low" exceeds "high", meaning the target is not in the collection.

The prerequisite for binary search is that the collection must be sorted. If the data is unsorted, you must sort it first (typically O(n log n)) before binary search can be applied. This means binary search is most beneficial when you need to perform many searches on the same dataset, since the one-time sorting cost is amortized over multiple lookups.

In terms of complexity, the best case is O(1) -- the target is exactly at the midpoint on the first check. Both the average and worst cases are O(log n), because each comparison halves the search space. For a collection of one million elements, binary search needs at most about 20 comparisons, compared to one million for linear search. The iterative version uses O(1) space since it only maintains the two pointers and a midpoint variable. A recursive implementation would use O(log n) space due to the call stack.

A critical implementation detail is how you calculate the middle index. The naive formula "mid = (low + high) / 2" can cause integer overflow when "low" and "high" are both large. The safe alternative is "mid = low + (high - low) / 2", which produces the same result without the risk of overflow.

Edge cases to handle include: an empty collection (return "not found" immediately), a single-element collection, and duplicate values. When duplicates exist, standard binary search finds one occurrence but does not guarantee it is the first or last. Variants like "lower bound" and "upper bound" binary search address this by finding the first or last position where the target could be inserted while maintaining sorted order.

Binary search is foundational to many advanced techniques. It appears in searching sorted arrays, implementing efficient set and map operations, solving optimization problems (binary search on the answer), and in data structures like balanced binary search trees and B-trees used in databases and file systems.`,
  pseudocode: `function binarySearch(array, target):
    low = 0
    high = length(array) - 1

    while low <= high:
        mid = low + floor((high - low) / 2)

        if array[mid] == target:
            return mid
        else if array[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1`,
};

export default binarySearch;
