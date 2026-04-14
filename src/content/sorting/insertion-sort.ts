import { Algorithm } from "@/lib/types";

const insertionSort: Algorithm = {
  slug: "insertion-sort",
  name: "Insertion Sort",
  category: "sorting",
  description:
    "A simple sorting algorithm that builds the final sorted array one element at a time by repeatedly inserting each element into its correct position within the already-sorted portion.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  explanation: `Insertion Sort is an intuitive sorting algorithm that mimics the way most people sort a hand of playing cards. You start with one card in your hand (the sorted portion), then pick up each subsequent card and slide it into the correct position among the cards you are already holding. The algorithm builds up the sorted portion of the array one element at a time, from left to right.

The algorithm works by iterating through the array starting from the second element. For each element (called the "key"), it compares the key to the elements before it in the sorted portion, moving each larger element one position to the right to make room. When it finds an element that is less than or equal to the key, or reaches the beginning of the array, it inserts the key into the vacated position. This shifting-and-inserting process repeats until every element has been placed into its correct position.

Insertion Sort achieves its best-case time complexity of O(n) when the input is already sorted, since each element only needs to be compared once to the element before it, with no shifting required. Conversely, the worst case of O(n²) occurs when the input is sorted in reverse order, because every element must be compared to and shifted past every element in the sorted portion.

One of the greatest strengths of Insertion Sort is its efficiency on small or nearly sorted datasets. In practice, it often outperforms more theoretically efficient algorithms like Merge Sort or Quick Sort for arrays with fewer than 10 to 20 elements, due to its low overhead and excellent cache performance. For this reason, many optimized sorting implementations (including those in standard libraries) use Insertion Sort as the base case for small subarrays within a larger divide-and-conquer algorithm like Timsort or Introsort.

Insertion Sort is a stable sorting algorithm, meaning it preserves the relative order of elements that compare as equal. It is also adaptive, meaning its running time decreases as the input becomes more sorted. These properties, combined with its in-place O(1) space usage and simplicity of implementation, make it an excellent choice for specific practical scenarios despite its quadratic worst-case complexity.`,
  pseudocode: `procedure insertionSort(A: list of comparable items)
    n = length(A)
    for i = 1 to n - 1 do
        key = A[i]
        j = i - 1
        while j >= 0 and A[j] > key do
            A[j + 1] = A[j]
            j = j - 1
        end while
        A[j + 1] = key
    end for
end procedure`,
};

export default insertionSort;
