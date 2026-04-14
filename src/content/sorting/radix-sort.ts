import { Algorithm } from "@/lib/types";

const radixSort: Algorithm = {
  slug: "radix-sort",
  name: "Radix Sort",
  category: "sorting",
  description:
    "A non-comparison sort that processes integers digit by digit, using a stable sort (like Counting Sort) at each digit position.",
  timeComplexity: {
    best: "O(d·(n + k))",
    average: "O(d·(n + k))",
    worst: "O(d·(n + k))",
  },
  spaceComplexity: "O(n + k)",
  explanation: `Radix Sort is a non-comparison integer sorting algorithm that sorts numbers by processing individual digits. It processes digits from least significant to most significant (LSD Radix Sort) or from most significant to least significant (MSD Radix Sort). At each digit position, it uses a stable sorting algorithm (typically Counting Sort) as a subroutine. The name "radix" refers to the base of the number system being used.

The LSD (Least Significant Digit) variant is more commonly implemented. It works by first sorting all numbers by their ones digit, then by their tens digit, then hundreds, and so on. Because the intermediate sort must be stable, the relative order from the previous digit's sort is preserved. After processing all d digits, the array is fully sorted. This might seem counterintuitive — why sort by the least important digit first? — but the stability of each pass ensures that the final result is correct.

The time complexity is O(d·(n + k)) where d is the number of digits, n is the number of elements, and k is the range of each digit (10 for decimal, 256 for bytes). For fixed-width integers with d = O(log n) digits, Radix Sort achieves O(n log n) time but with a smaller constant than comparison-based sorts when n is large. For numbers with a fixed number of digits (like 32-bit integers where d = 4 bytes), it runs in O(n) time.

Radix Sort has a fascinating history dating back to the 1890s, when Herman Hollerith used a radix-based approach with punch cards for the US Census. In computing, it was one of the first sorting algorithms used on early computers. Today, Radix Sort is used in practice for sorting large datasets of integers or fixed-length strings. It is particularly effective in database systems, network packet routing (sorting IP addresses), and suffix array construction.

The MSD variant works top-down and can short-circuit when elements are already separated into distinct buckets, making it cache-friendly for certain access patterns. It is naturally suited for sorting variable-length strings in lexicographic order, similar to how words are ordered in a dictionary.`,
  pseudocode: `procedure RadixSort(array)
    max_val = maximum value in array
    d = number of digits in max_val

    for digit = 0 to d - 1 do
        // Use Counting Sort on current digit
        CountingSortByDigit(array, digit)
    end for
end procedure

procedure CountingSortByDigit(array, digit)
    n = length(array)
    output = new array of size n
    count = new array of size 10, initialized to 0

    // Count occurrences of each digit
    for i = 0 to n - 1 do
        d = getDigit(array[i], digit)
        count[d] = count[d] + 1
    end for

    // Cumulative sum
    for i = 1 to 9 do
        count[i] = count[i] + count[i - 1]
    end for

    // Place elements (reverse for stability)
    for i = n - 1 downto 0 do
        d = getDigit(array[i], digit)
        output[count[d] - 1] = array[i]
        count[d] = count[d] - 1
    end for

    copy output to array
end procedure

procedure getDigit(number, digit)
    return (number / 10^digit) mod 10
end procedure`,
};

export default radixSort;
