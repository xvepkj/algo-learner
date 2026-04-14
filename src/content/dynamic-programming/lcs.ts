import { Algorithm } from "@/lib/types";

const lcs: Algorithm = {
  slug: "lcs",
  name: "Longest Common Subsequence",
  category: "dynamic-programming",
  description:
    "Find the longest subsequence common to two sequences using dynamic programming, fundamental to diff tools and bioinformatics.",
  timeComplexity: { best: "O(m·n)", average: "O(m·n)", worst: "O(m·n)" },
  spaceComplexity: "O(m·n)",
  explanation: `The Longest Common Subsequence (LCS) problem finds the longest sequence of characters that appears in the same relative order (but not necessarily contiguously) in both input strings. For example, the LCS of "ABCBDAB" and "BDCAB" is "BCAB" with length 4. Unlike the longest common substring, the characters need not be adjacent in the original strings.

LCS is solved with a classic 2D dynamic programming table. Let dp[i][j] represent the length of the LCS of the first i characters of string X and the first j characters of string Y. If X[i] equals Y[j], then dp[i][j] = dp[i-1][j-1] + 1 (extend the LCS by this matching character). Otherwise, dp[i][j] = max(dp[i-1][j], dp[i][j-1]) (take the better of ignoring the current character from either string). The base case is dp[0][j] = dp[i][0] = 0.

The actual subsequence can be reconstructed by backtracking through the table. Starting from dp[m][n], if the characters match, include that character and move diagonally. If they don't match, move in the direction of the larger value (up or left). This traceback produces the LCS in reverse order.

LCS is the algorithmic foundation of the Unix diff utility (and its descendants like git diff), which computes the minimum edit to transform one file into another by finding the LCS of the two files' lines. In bioinformatics, LCS and its variants are used to align DNA, RNA, and protein sequences to identify evolutionary relationships. The Needleman-Wunsch algorithm for global sequence alignment is essentially a weighted LCS.

The time and space complexity are both O(m·n). Space can be reduced to O(min(m,n)) using the observation that only two rows of the table are needed at any time, though this sacrifices the ability to reconstruct the actual subsequence. The Hunt-Szymanski algorithm achieves O((r + n) log n) time where r is the number of matching pairs, which is faster when matches are sparse.`,
  pseudocode: `procedure LCS(X, Y)
    m = length(X)
    n = length(Y)
    dp = (m+1) × (n+1) table initialized to 0

    for i = 1 to m do
        for j = 1 to n do
            if X[i-1] == Y[j-1] then
                dp[i][j] = dp[i-1][j-1] + 1
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
            end if
        end for
    end for

    // Backtrack to find the actual subsequence
    result = empty string
    i = m, j = n
    while i > 0 and j > 0 do
        if X[i-1] == Y[j-1] then
            prepend X[i-1] to result
            i = i - 1, j = j - 1
        else if dp[i-1][j] > dp[i][j-1] then
            i = i - 1
        else
            j = j - 1
        end if
    end while

    return (dp[m][n], result)
end procedure`,
};

export default lcs;
