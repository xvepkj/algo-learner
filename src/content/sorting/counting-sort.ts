import { Algorithm } from "@/lib/types";

const countingSort: Algorithm = {
  slug: "counting-sort",
  name: "Counting Sort",
  category: "sorting",
  description:
    "A non-comparison integer sorting algorithm that counts occurrences of each value and uses arithmetic to determine positions.",
  timeComplexity: {
    best: "O(n + k)",
    average: "O(n + k)",
    worst: "O(n + k)",
  },
  spaceComplexity: "O(n + k)",
  explanation: `Counting Sort is a non-comparison-based sorting algorithm that sorts integers by counting the number of occurrences of each distinct value. Unlike comparison-based sorts (which have an Ω(n log n) lower bound), Counting Sort achieves linear time O(n + k), where n is the number of elements and k is the range of input values. It was first described by Harold Seward in 1954 in his MIT master's thesis.

The algorithm works in three phases. First, it creates a count array of size k+1 (where k is the maximum value) and counts how many times each value appears in the input. Second, it transforms the count array into a cumulative sum array, where each position stores the number of elements less than or equal to that value. Third, it iterates through the input in reverse order, using the cumulative counts to place each element directly into its correct position in the output array, decrementing the count each time.

Counting Sort is a stable sort — elements with equal values appear in the same relative order in the output as they did in the input. This stability property is crucial because it allows Counting Sort to be used as a subroutine in Radix Sort, where stability at each digit position is required for correctness.

The main limitation is that Counting Sort requires the range of values k to be reasonable. If k is much larger than n (for example, sorting a few 32-bit integers), the algorithm becomes impractical due to memory requirements. It works best when the range of input values is comparable to or smaller than the number of elements, such as sorting exam scores (0-100), ages, or characters in a string.

Counting Sort is widely used in practice for specific domains: sorting characters for string processing, as a subroutine in Radix Sort, histogram generation, and anywhere integers within a known small range need to be sorted efficiently.`,
  pseudocode: `procedure CountingSort(array, k)
    n = length(array)
    output = new array of size n
    count = new array of size (k + 1), initialized to 0

    // Phase 1: Count occurrences
    for i = 0 to n - 1 do
        count[array[i]] = count[array[i]] + 1
    end for

    // Phase 2: Cumulative sum
    for i = 1 to k do
        count[i] = count[i] + count[i - 1]
    end for

    // Phase 3: Place elements (reverse for stability)
    for i = n - 1 downto 0 do
        output[count[array[i]] - 1] = array[i]
        count[array[i]] = count[array[i]] - 1
    end for

    return output
end procedure`,
};

export default countingSort;
