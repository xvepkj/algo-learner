import { Algorithm } from "@/lib/types";

const quickSort: Algorithm = {
  slug: "quick-sort",
  name: "Quick Sort",
  category: "sorting",
  description:
    "A highly efficient, in-place, divide-and-conquer sorting algorithm that selects a pivot element and partitions the array so that elements less than the pivot come before it and elements greater come after it, then recursively sorts the partitions.",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(log n)",
  explanation: `Quick Sort, developed by Tony Hoare in 1959, is one of the most widely used sorting algorithms in practice. Despite its O(n²) worst-case time complexity, its average-case performance of O(n log n) with excellent constant factors makes it faster than most other sorting algorithms for typical inputs. It is the basis for the default sort in many programming language standard libraries, including C's qsort.

The algorithm operates by choosing a "pivot" element from the array and partitioning the remaining elements into two groups: those less than or equal to the pivot, and those greater than the pivot. The pivot is then placed in its final sorted position between the two groups. This partitioning step is the heart of Quick Sort and runs in O(n) time with a single pass through the array. The algorithm then recursively applies the same process to the left and right partitions.

The choice of pivot is critical to Quick Sort's performance. In the worst case — when the pivot is always the smallest or largest element — the partitions are maximally unbalanced, leading to O(n²) behavior. This happens, for example, when a naive implementation always picks the first element as the pivot and the input is already sorted. Common strategies to avoid this include choosing the median of three elements (first, middle, last), selecting a random pivot, or using the "ninther" (median of medians of three). Randomized pivot selection gives O(n log n) expected time regardless of the input.

Quick Sort is an in-place algorithm, meaning it does not require significant additional memory beyond the input array. However, the recursion stack uses O(log n) space on average. In the worst case, the recursion depth can reach O(n), but this can be mitigated using tail-call optimization — always recursing on the smaller partition first and using iteration for the larger one. This technique guarantees O(log n) stack depth.

Quick Sort is not a stable sorting algorithm; equal elements may be rearranged relative to each other during partitioning. When stability is required, Merge Sort is typically preferred. However, Quick Sort's superior cache performance — due to its sequential memory access pattern and in-place nature — often makes it the faster choice in practice. Modern hybrid algorithms like Introsort combine Quick Sort with Heap Sort (as a fallback when recursion depth exceeds a threshold) and Insertion Sort (for small subarrays) to achieve both excellent average performance and guaranteed O(n log n) worst-case behavior.`,
  pseudocode: `procedure quickSort(A: list of comparable items, low, high)
    if low < high then
        pivotIndex = partition(A, low, high)
        quickSort(A, low, pivotIndex - 1)
        quickSort(A, pivotIndex + 1, high)
    end if
end procedure

procedure partition(A, low, high)
    pivot = A[high]
    i = low - 1

    for j = low to high - 1 do
        if A[j] <= pivot then
            i = i + 1
            swap(A[i], A[j])
        end if
    end for

    swap(A[i + 1], A[high])
    return i + 1
end procedure`,
};

export default quickSort;
