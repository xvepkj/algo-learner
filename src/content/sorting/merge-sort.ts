import { Algorithm } from "@/lib/types";

const mergeSort: Algorithm = {
  slug: "merge-sort",
  name: "Merge Sort",
  category: "sorting",
  description:
    "An efficient, stable, divide-and-conquer sorting algorithm that divides the array into halves, recursively sorts each half, and then merges the two sorted halves back together.",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
  },
  spaceComplexity: "O(n)",
  explanation: `Merge Sort is a classic divide-and-conquer algorithm that was invented by John von Neumann in 1945. It is one of the most respected sorting algorithms in computer science due to its guaranteed O(n log n) time complexity in all cases and its elegant recursive structure. The core idea is simple: divide the unsorted array into two halves, recursively sort each half, and then merge the two sorted halves into a single sorted array.

The divide step is trivial — the array is split at its midpoint. The real work happens in the merge step. Given two sorted subarrays, the merge procedure creates a new sorted array by repeatedly comparing the front elements of each subarray and appending the smaller one to the output. When one subarray is exhausted, the remaining elements of the other are appended directly. This merge operation runs in O(n) time and is the key to the algorithm's efficiency.

The recursion creates a tree of subproblems. At the top level, one merge of size n is performed. At the next level, two merges of size n/2 are performed. This continues until the base case of single-element (or empty) subarrays is reached, which are trivially sorted. Since there are log n levels of recursion and each level does O(n) total work across all merges, the overall time complexity is O(n log n) regardless of the input order.

Merge Sort requires O(n) additional space for the temporary arrays used during merging. This is its primary disadvantage compared to in-place algorithms like Quick Sort or Heap Sort. However, this extra space cost comes with significant benefits: Merge Sort is stable (equal elements retain their relative order), its performance is completely predictable (no worst-case degradation), and it is well-suited for sorting linked lists where the merge step can be done in place.

Merge Sort is the algorithm of choice when stability and guaranteed worst-case performance are important. It is used as the foundation for Timsort, the default sorting algorithm in Python and Java for objects. It is also highly parallelizable, since the two recursive calls are independent and can be executed simultaneously. For external sorting — sorting data that does not fit in memory — Merge Sort's sequential access pattern makes it far superior to algorithms that rely on random access.`,
  pseudocode: `procedure mergeSort(A: list of comparable items)
    if length(A) <= 1 then
        return A
    end if

    mid = length(A) / 2
    left = mergeSort(A[0..mid - 1])
    right = mergeSort(A[mid..end])

    return merge(left, right)
end procedure

procedure merge(left, right)
    result = empty list
    i = 0
    j = 0

    while i < length(left) and j < length(right) do
        if left[i] <= right[j] then
            append left[i] to result
            i = i + 1
        else
            append right[j] to result
            j = j + 1
        end if
    end while

    append remaining elements of left to result
    append remaining elements of right to result

    return result
end procedure`,
};

export default mergeSort;
