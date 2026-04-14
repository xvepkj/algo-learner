import { Algorithm } from "@/lib/types";

const selectionSort: Algorithm = {
  slug: "selection-sort",
  name: "Selection Sort",
  category: "sorting",
  description:
    "An in-place comparison sorting algorithm that divides the input into a sorted and unsorted region, and repeatedly selects the smallest element from the unsorted region to append to the sorted region.",
  timeComplexity: {
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  explanation: `Selection Sort is a straightforward comparison-based sorting algorithm that works by dividing the array into two conceptual regions: a sorted region on the left and an unsorted region on the right. Initially, the sorted region is empty and the unsorted region contains the entire array. The algorithm repeatedly finds the minimum element from the unsorted region and moves it to the end of the sorted region.

In each iteration, the algorithm scans through the entire unsorted portion to locate the element with the smallest value. Once found, that element is swapped with the first element of the unsorted region, effectively growing the sorted region by one and shrinking the unsorted region by one. This process continues until the unsorted region is empty and the entire array is sorted.

A key characteristic of Selection Sort is that it always performs O(n²) comparisons regardless of the initial order of the input. Unlike Bubble Sort, it cannot detect an already-sorted list early. However, it does have an advantage in terms of the number of swaps: Selection Sort performs at most n - 1 swaps, which is the minimum possible. This makes it useful in situations where the cost of swapping elements is high, such as when elements are large records that are expensive to move in memory.

Selection Sort is not a stable sorting algorithm in its typical implementation. Equal elements may have their relative order changed during the swap step. For example, if two elements with the same value appear in the unsorted region, the swap with the minimum could place them out of their original order.

Despite its simplicity and O(n²) time complexity in all cases, Selection Sort has practical uses. It performs well on small arrays, is easy to implement correctly, and its minimal number of swaps can be beneficial for specific hardware or data scenarios. It is also useful as a teaching tool to illustrate the concept of building a sorted output one element at a time.`,
  pseudocode: `procedure selectionSort(A: list of comparable items)
    n = length(A)
    for i = 0 to n - 2 do
        minIndex = i
        for j = i + 1 to n - 1 do
            if A[j] < A[minIndex] then
                minIndex = j
            end if
        end for
        if minIndex != i then
            swap(A[i], A[minIndex])
        end if
    end for
end procedure`,
};

export default selectionSort;
