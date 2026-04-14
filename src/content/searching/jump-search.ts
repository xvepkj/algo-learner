import { Algorithm } from "@/lib/types";

const jumpSearch: Algorithm = {
  slug: "jump-search",
  name: "Jump Search",
  category: "searching",
  description:
    "Search a sorted array by jumping ahead by fixed steps, then performing a linear search within the identified block.",
  timeComplexity: {
    best: "O(1)",
    average: "O(√n)",
    worst: "O(√n)",
  },
  spaceComplexity: "O(1)",
  explanation: `Jump Search is a searching algorithm designed for sorted arrays that works by jumping ahead by a fixed number of steps (the "block size") and then performing a linear search within the relevant block. It offers a middle ground between Linear Search's O(n) and Binary Search's O(log n) time complexity, achieving O(√n) performance.

The algorithm determines an optimal jump size of √n (the square root of the array length). It starts at index 0 and jumps forward by this step size, comparing the element at each jump position with the target. If the element at the current position is less than the target, it jumps forward again. When it finds a position where the element is greater than or equal to the target (or reaches the end), it knows the target must be in the previous block. It then performs a linear scan backward from the current position to find the exact element.

The optimal jump size of √n minimizes the total number of comparisons. With a jump size of m, we make at most n/m jumps and then at most m linear comparisons. The total is n/m + m, which is minimized when n/m = m, giving m = √n and total comparisons of 2√n. This analysis assumes a uniform distribution of the target's position.

Jump Search is particularly useful when jumping backward is costly but jumping forward is cheap — for example, searching in a linked list stored on disk or tape, where sequential forward access is fast but random backward access is slow. In such scenarios, Binary Search's random access pattern is inefficient, while Jump Search only moves forward during the jump phase.

Compared to Binary Search, Jump Search has a worse time complexity (O(√n) vs O(log n)) but has the advantage of traversing back only once. In practice, Binary Search is preferred for in-memory arrays, but Jump Search has educational value in demonstrating the trade-off between jump size and linear scan length.`,
  pseudocode: `procedure JumpSearch(array, target)
    n = length(array)
    step = floor(sqrt(n))
    prev = 0

    // Jump phase: find the block containing target
    while array[min(step, n) - 1] < target do
        prev = step
        step = step + floor(sqrt(n))
        if prev >= n then
            return -1    // Not found
        end if
    end while

    // Linear search phase: scan within the block
    while array[prev] < target do
        prev = prev + 1
        if prev == min(step, n) then
            return -1    // Not found
        end if
    end while

    if array[prev] == target then
        return prev
    end if

    return -1    // Not found
end procedure`,
};

export default jumpSearch;
