import { Algorithm } from "@/lib/types";

const boyerMoore: Algorithm = {
  slug: "boyer-moore",
  name: "Boyer-Moore Algorithm",
  category: "string",
  description:
    "A highly efficient string matching algorithm that scans the pattern right-to-left and uses bad character and good suffix heuristics to skip positions.",
  timeComplexity: {
    best: "O(n/m)",
    average: "O(n)",
    worst: "O(n·m)",
  },
  spaceComplexity: "O(m + σ)",
  explanation: `The Boyer-Moore algorithm, developed by Robert Boyer and J Strother Moore in 1977, is considered one of the most efficient string searching algorithms for practical use. Its key insight is to compare the pattern against the text from right to left (rather than left to right), which allows it to skip large portions of the text when mismatches occur. In the best case, it can find a pattern of length m in a text of length n by examining only n/m characters — sublinear time!

The algorithm uses two preprocessing heuristics to determine how far to shift the pattern when a mismatch occurs. The Bad Character Rule looks at the character in the text that caused the mismatch. If this character doesn't appear in the pattern at all, the entire pattern can be shifted past that position. If it does appear, the pattern is shifted to align the rightmost occurrence of that character with the mismatched position. This is computed from a bad character table built during preprocessing.

The Good Suffix Rule is more complex. When a mismatch occurs after some characters at the right end of the pattern have matched, the algorithm looks for another occurrence of this matched suffix elsewhere in the pattern. If found, the pattern is shifted to align that occurrence. If not found, it looks for the longest prefix of the pattern that matches a suffix of the matched portion. The algorithm uses the maximum of the two heuristic shifts, ensuring maximum progress.

For typical English text and patterns, Boyer-Moore is often the fastest string matching algorithm in practice, significantly outperforming KMP. This is because the bad character heuristic frequently produces large shifts — when the mismatched text character doesn't appear in the pattern (common for large alphabets), the pattern skips forward by its entire length. The algorithm is used in text editors (like GNU grep), file search utilities, and network intrusion detection systems.

The Horspool variant (1980) simplifies Boyer-Moore by using only the bad character rule applied to the last text character in the window, regardless of where the mismatch occurred. The Sunday variant (1990) further simplifies by looking at the character just beyond the current window. Both variants are simpler to implement and often perform comparably to full Boyer-Moore in practice.`,
  pseudocode: `procedure BoyerMoore(text, pattern)
    n = length(text)
    m = length(pattern)
    matches = empty list

    // Preprocessing: Bad Character Table
    badChar = array of size ALPHABET_SIZE, filled with -1
    for i = 0 to m - 1 do
        badChar[pattern[i]] = i
    end for

    // Search phase
    s = 0    // shift of pattern with respect to text
    while s <= n - m do
        j = m - 1    // start comparing from right end

        // Match from right to left
        while j >= 0 and pattern[j] == text[s + j] do
            j = j - 1
        end while

        if j < 0 then
            // Pattern found at shift s
            add s to matches
            if s + m < n then
                s = s + m - badChar[text[s + m]]
            else
                s = s + 1
            end if
        else
            // Mismatch — shift using bad character rule
            shift = j - badChar[text[s + j]]
            s = s + max(1, shift)
        end if
    end while

    return matches
end procedure`,
};

export default boyerMoore;
