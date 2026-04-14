import { Algorithm } from "@/lib/types";

const kmp: Algorithm = {
  slug: "kmp",
  name: "KMP Pattern Matching",
  category: "string",
  description:
    "The Knuth-Morris-Pratt algorithm for efficient string pattern matching that avoids redundant comparisons by using a precomputed partial match table (failure function) to skip ahead intelligently when a mismatch occurs.",
  timeComplexity: {
    best: "O(n + m)",
    average: "O(n + m)",
    worst: "O(n + m)",
  },
  spaceComplexity: "O(m)",
  explanation: `The Knuth-Morris-Pratt (KMP) algorithm is a landmark string-matching algorithm developed by Donald Knuth, Vaughan Pratt, and James Morris in 1977. It solves the problem of finding all occurrences of a pattern string P of length m within a text string T of length n in O(n + m) time, which is a significant improvement over the naive approach's O(n * m) worst case.

The naive string matching algorithm slides the pattern one position at a time across the text. At each position, it compares the pattern character by character against the text. When a mismatch occurs at position j of the pattern, the naive algorithm discards all the information gained from the previous comparisons, shifts the pattern by one position, and starts comparing from the beginning of the pattern again. This leads to redundant comparisons and poor worst-case performance, especially with patterns like "AAAAAAB" in text like "AAAAAAAAAB".

KMP's key insight is that when a mismatch occurs after some characters have matched, the pattern itself contains enough information to determine where the next potential match could begin, allowing us to skip positions that are guaranteed not to match. This information is encoded in a preprocessing step that builds a "failure function" or "partial match table" (also called the LPS array -- Longest Proper Prefix which is also a Suffix).

The LPS array is computed for the pattern alone, independent of the text. For each position j in the pattern, lps[j] stores the length of the longest proper prefix of the substring P[0..j] that is also a suffix of that substring. A "proper" prefix means the entire string itself is excluded. For example, for the pattern "ABCABD", the LPS array is [0, 0, 0, 1, 2, 0]. At position 4 (character 'B'), the substring "ABCAB" has "AB" as both a prefix and a suffix, so lps[4] = 2.

During the search phase, we maintain two pointers: i for the text and j for the pattern. We compare T[i] with P[j]. If they match, we advance both pointers. If j reaches m, we have found a complete match at position i - m in the text, and we set j = lps[j - 1] to continue searching for further occurrences. If there is a mismatch and j > 0, we do not go back in the text -- instead, we set j = lps[j - 1], effectively aligning the pattern so that the longest matching prefix-suffix is still aligned with the text. If j is 0 and there is a mismatch, we simply advance i.

The crucial property is that the text pointer i never moves backward. In the naive algorithm, after a mismatch, we might re-examine the same text characters multiple times. In KMP, each text character is compared at most a constant number of times, giving the linear O(n + m) time guarantee. The O(m) preprocessing step to build the LPS array uses a similar technique, effectively running the pattern against itself.

Building the LPS array works as follows. We initialize lps[0] = 0 (a single character has no proper prefix that is also a suffix). We then iterate through the pattern with an index i starting at 1, maintaining a variable length that tracks the length of the previous longest prefix-suffix. If P[i] matches P[length], we increment length and set lps[i] = length. If there is a mismatch and length > 0, we set length = lps[length - 1] and try again without advancing i. If length is 0, we set lps[i] = 0 and move to the next position.

KMP is widely used in text editors, search engines, bioinformatics (DNA sequence matching), and compilers. While other algorithms like Boyer-Moore may be faster in practice for typical English text (due to its right-to-left scanning and bad character heuristic), KMP provides strong worst-case guarantees and is simpler to implement correctly. It is also a stepping stone to understanding more advanced string algorithms like Aho-Corasick (multi-pattern matching) and the concept of string automata.`,
  pseudocode: `// Build the LPS (Longest Proper Prefix-Suffix) array
procedure buildLPS(pattern)
    m = length(pattern)
    lps = array of size m, initialized to 0
    length = 0    // length of previous longest prefix-suffix
    i = 1

    while i < m do
        if pattern[i] == pattern[length] then
            length = length + 1
            lps[i] = length
            i = i + 1
        else
            if length > 0 then
                length = lps[length - 1]
                // Do not increment i
            else
                lps[i] = 0
                i = i + 1
            end if
        end if
    end while

    return lps
end procedure

// KMP Search
procedure kmpSearch(text, pattern)
    n = length(text)
    m = length(pattern)
    lps = buildLPS(pattern)

    matches = empty list
    i = 0    // index in text
    j = 0    // index in pattern

    while i < n do
        if text[i] == pattern[j] then
            i = i + 1
            j = j + 1
        end if

        if j == m then
            // Match found at index (i - j)
            add (i - j) to matches
            j = lps[j - 1]
        else if i < n and text[i] != pattern[j] then
            if j > 0 then
                j = lps[j - 1]
            else
                i = i + 1
            end if
        end if
    end while

    return matches
end procedure`,
};

export default kmp;
