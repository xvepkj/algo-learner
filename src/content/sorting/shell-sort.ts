import { Algorithm } from "@/lib/types";

const shellSort: Algorithm = {
  slug: "shell-sort",
  name: "Shell Sort",
  category: "sorting",
  description:
    "A generalization of insertion sort that allows exchange of items that are far apart, using a decreasing gap sequence.",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n^(4/3))",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  explanation: `Shell Sort, invented by Donald Shell in 1959, was one of the first sorting algorithms to break the O(n²) barrier. It is a generalization of Insertion Sort that starts by sorting elements that are far apart from each other, then progressively reduces the gap between elements to be compared and sorted. By the time the gap reaches 1, the array is nearly sorted, and the final Insertion Sort pass runs efficiently.

The algorithm works by choosing a sequence of gap values (also called increments). Shell's original sequence was n/2, n/4, ..., 1, but better sequences have been discovered. For each gap value h, the algorithm performs an h-sort — an Insertion Sort that only compares elements h positions apart. Elements are "roughly sorted" at each stage, meaning elements closer to their final position, which makes subsequent passes faster.

The choice of gap sequence dramatically affects performance. Shell's original sequence gives O(n²) worst case, but Hibbard's sequence (1, 3, 7, 15, ..., 2^k - 1) gives O(n^(3/2)), Sedgewick's sequence achieves O(n^(4/3)), and Ciura's empirically derived sequence (1, 4, 10, 23, 57, 132, 301, 701) performs best in practice. The exact complexity for the best possible gap sequence remains an open problem in computer science — one of the few simple algorithms whose optimal complexity is still unknown.

Shell Sort's main advantages are its simplicity, in-place operation (O(1) extra space), and good performance on medium-sized arrays. It has a very small code footprint, making it popular in embedded systems and situations where code size matters (it was used in the Linux kernel's implementation of uClibc sort). Unlike Merge Sort, it requires no auxiliary memory; unlike Quick Sort, it has no worst-case O(n²) with adversarial inputs when using a good gap sequence.

For small to medium arrays (up to a few thousand elements), Shell Sort often outperforms more sophisticated O(n log n) algorithms due to low overhead and cache-friendly access patterns. It represents an important stepping stone in the history of sorting algorithms, demonstrating how clever restructuring of a simple algorithm can yield dramatic performance improvements.`,
  pseudocode: `procedure ShellSort(array)
    n = length(array)

    // Start with a large gap, reduce it
    gap = floor(n / 2)

    while gap > 0 do
        // Perform gapped insertion sort
        for i = gap to n - 1 do
            temp = array[i]
            j = i

            // Shift elements that are gap-apart
            while j >= gap and array[j - gap] > temp do
                array[j] = array[j - gap]
                j = j - gap
            end while

            array[j] = temp
        end for

        gap = floor(gap / 2)
    end while
end procedure`,
};

export default shellSort;
