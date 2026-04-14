import { Algorithm } from "@/lib/types";

const heapSort: Algorithm = {
  slug: "heap-sort",
  name: "Heap Sort",
  category: "sorting",
  description:
    "A comparison-based sorting algorithm that uses a binary heap data structure to build a max-heap from the input, then repeatedly extracts the maximum element to produce a sorted array.",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
  },
  spaceComplexity: "O(1)",
  explanation: `Heap Sort is an efficient comparison-based sorting algorithm that leverages the binary heap data structure to achieve guaranteed O(n log n) performance in all cases. It was originally proposed by J. W. J. Williams in 1964 and later refined by Robert W. Floyd. The algorithm combines the favorable time complexity of Merge Sort with the in-place memory usage of Quick Sort, making it an important algorithm in the sorting toolkit.

The algorithm works in two main phases. In the first phase, the input array is transformed into a max-heap — a complete binary tree where every parent node is greater than or equal to its children. This is done using the "heapify" (also called "sift-down") procedure, which is applied from the last non-leaf node up to the root. Building the heap takes O(n) time, which is a non-obvious result proven by the fact that most nodes are near the bottom of the tree and require very few swaps.

In the second phase, the algorithm repeatedly extracts the maximum element from the heap. Since the root of a max-heap is always the largest element, the algorithm swaps the root with the last element of the heap, reduces the heap size by one (effectively placing the largest element in its final sorted position at the end of the array), and then calls heapify on the root to restore the max-heap property. This extraction phase performs n - 1 extractions, each requiring O(log n) time for the heapify step, giving O(n log n) for the entire phase.

A notable property of Heap Sort is that its time complexity is O(n log n) in the best, average, and worst cases. It never degrades to O(n²) like Quick Sort can. Combined with its O(1) auxiliary space usage (the heap is built in place within the input array), Heap Sort provides strong worst-case guarantees with minimal memory overhead. This makes it valuable in systems with strict memory constraints or real-time requirements where predictable performance is essential.

However, Heap Sort has some practical disadvantages. It is not a stable sort — equal elements may not retain their original relative order. Its cache performance is generally poor compared to Quick Sort, because the heap operations access memory in a non-sequential pattern, jumping between parent and child nodes that can be far apart in the array. For this reason, Quick Sort typically outperforms Heap Sort on average in practice despite its worse theoretical worst case. Heap Sort is most commonly used as a fallback within hybrid algorithms like Introsort, where it provides the worst-case guarantee while Quick Sort handles the common case efficiently.`,
  pseudocode: `procedure heapSort(A: list of comparable items)
    n = length(A)

    // Build max-heap (heapify from last non-leaf to root)
    for i = n / 2 - 1 down to 0 do
        siftDown(A, n, i)
    end for

    // Extract elements from heap one by one
    for i = n - 1 down to 1 do
        swap(A[0], A[i])
        siftDown(A, i, 0)
    end for
end procedure

procedure siftDown(A, heapSize, i)
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < heapSize and A[left] > A[largest] then
        largest = left
    end if

    if right < heapSize and A[right] > A[largest] then
        largest = right
    end if

    if largest != i then
        swap(A[i], A[largest])
        siftDown(A, heapSize, largest)
    end if
end procedure`,
};

export default heapSort;
