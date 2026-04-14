import { Algorithm } from "@/lib/types";

const interpolationSearch: Algorithm = {
  slug: "interpolation-search",
  name: "Interpolation Search",
  category: "searching",
  description:
    "An improved binary search that estimates the position of the target based on the distribution of values, like looking up a word in a dictionary.",
  timeComplexity: {
    best: "O(1)",
    average: "O(log log n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(1)",
  explanation: `Interpolation Search is an improvement over Binary Search for sorted arrays where the values are uniformly distributed. Instead of always checking the middle element, it estimates where the target is likely to be based on the value being searched for and the range of values in the current search interval. This is analogous to how humans search a dictionary — when looking for a word starting with 'W', we open the book near the end, not the middle.

The key formula estimates the position: pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]). This linear interpolation assumes values are evenly distributed between arr[low] and arr[high]. If the distribution is truly uniform, the estimated position is very close to the actual position, leading to O(log log n) average time — dramatically faster than Binary Search's O(log n).

The algorithm proceeds like Binary Search but uses the interpolated position instead of the midpoint. If the element at the estimated position equals the target, we're done. If it's less, we search the right portion; if it's greater, we search the left portion. The search interval shrinks much faster than in Binary Search when the data is uniformly distributed.

However, Interpolation Search has a significant weakness: its worst-case complexity is O(n), which occurs when data is exponentially distributed or when the interpolation consistently estimates the wrong position. For example, an array like [1, 2, 3, 4, ..., 998, 999, 1000000] would cause poor estimates when searching for values near 1000000. In the worst case, each step only eliminates one element.

In practice, Interpolation Search excels on large, uniformly distributed datasets. It is used in database systems for index lookups when the key distribution is known to be roughly uniform. A variant called Interpolation-Sequential Search combines interpolation with sequential scanning for robustness. The algorithm was first described by W. W. Peterson in 1957 and analyzed more rigorously by Yao and Yao in 1976.`,
  pseudocode: `procedure InterpolationSearch(array, target)
    low = 0
    high = length(array) - 1

    while low <= high
          and target >= array[low]
          and target <= array[high] do

        if low == high then
            if array[low] == target then
                return low
            end if
            return -1
        end if

        // Estimate position using interpolation
        pos = low + floor(
            ((target - array[low]) * (high - low))
            / (array[high] - array[low])
        )

        if array[pos] == target then
            return pos
        else if array[pos] < target then
            low = pos + 1
        else
            high = pos - 1
        end if
    end while

    return -1    // Not found
end procedure`,
};

export default interpolationSearch;
