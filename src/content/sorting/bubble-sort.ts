import { Algorithm } from "@/lib/types";

const bubbleSort: Algorithm = {
  slug: "bubble-sort",
  name: "Bubble Sort",
  category: "sorting",
  description:
    "A simple comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  explanation: `Bubble Sort is one of the simplest sorting algorithms and is often the first sorting algorithm taught in computer science courses. It works by repeatedly traversing the list from left to right, comparing each pair of adjacent elements, and swapping them if the left element is greater than the right one. After each complete pass through the list, the largest unsorted element "bubbles up" to its correct position at the end of the array.

The algorithm gets its name from the way larger elements gradually float to the top of the list, much like bubbles rising to the surface of water. During the first pass, the largest element will be moved to the last position. During the second pass, the second-largest element will reach its correct position, and so on. This means that after k passes, the last k elements are guaranteed to be in their final sorted positions.

An important optimization is the use of a "swapped" flag. If during a complete pass no swaps are made, the list is already sorted and the algorithm can terminate early. This optimization gives Bubble Sort its best-case time complexity of O(n) when the input is already sorted, since only one pass is needed to confirm that no swaps are required.

Despite its simplicity, Bubble Sort is rarely used in practice for large datasets because of its O(n²) average and worst-case time complexity. It performs poorly compared to more advanced algorithms like Merge Sort or Quick Sort. However, it has some redeeming qualities: it is easy to understand and implement, it sorts in place with O(1) extra memory, it is stable (equal elements maintain their relative order), and it can detect an already-sorted list efficiently.

Bubble Sort is most appropriate for educational purposes, for very small datasets, or in situations where the data is nearly sorted and the early-termination optimization can take effect. It also works well in environments where code simplicity is more important than performance.`,
  pseudocode: `procedure bubbleSort(A: list of comparable items)
    n = length(A)
    for i = 0 to n - 1 do
        swapped = false
        for j = 0 to n - i - 2 do
            if A[j] > A[j + 1] then
                swap(A[j], A[j + 1])
                swapped = true
            end if
        end for
        if not swapped then
            break
        end if
    end for
end procedure`,
};

export default bubbleSort;
