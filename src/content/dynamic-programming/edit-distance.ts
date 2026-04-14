import { Algorithm } from "@/lib/types";

const editDistance: Algorithm = {
  slug: "edit-distance",
  name: "Edit Distance (Levenshtein)",
  category: "dynamic-programming",
  description:
    "Compute the minimum number of single-character insertions, deletions, and substitutions to transform one string into another.",
  timeComplexity: { best: "O(m·n)", average: "O(m·n)", worst: "O(m·n)" },
  spaceComplexity: "O(m·n)",
  explanation: `The Edit Distance (also called Levenshtein distance, after Vladimir Levenshtein who defined it in 1965) measures the minimum number of single-character operations needed to transform one string into another. The allowed operations are: insertion of a character, deletion of a character, and substitution (replacement) of one character with another. For example, the edit distance between "kitten" and "sitting" is 3: substitute k→s, substitute e→i, insert g.

The dynamic programming solution builds a 2D table where dp[i][j] represents the edit distance between the first i characters of string A and the first j characters of string B. For each cell, there are three choices: (1) if A[i] = B[j], take dp[i-1][j-1] (characters match, no operation needed); (2) insertion: dp[i][j-1] + 1; (3) deletion: dp[i-1][j] + 1; (4) substitution: dp[i-1][j-1] + 1. The answer is min of these options. Base cases: dp[i][0] = i (delete all characters) and dp[0][j] = j (insert all characters).

Edit distance is one of the most widely applied string algorithms. Spell checkers use it to suggest corrections — words within a small edit distance of the misspelled word are likely candidates. Search engines use it for fuzzy matching and "did you mean?" suggestions. DNA and protein sequence comparison in bioinformatics is fundamentally an edit distance problem, where mutations correspond to insertions, deletions, and substitutions of nucleotides.

The algorithm has been extended in many ways. Damerau-Levenshtein distance adds transposition (swapping two adjacent characters) as a fourth operation, better modeling common typos. Weighted edit distance assigns different costs to different operations. The Wagner-Fischer algorithm (1974) is the standard DP implementation, while Ukkonen's algorithm optimizes the computation when only distances below a threshold are of interest.

Space can be optimized to O(min(m,n)) by keeping only two rows of the table, at the cost of losing the ability to reconstruct the actual edit sequence. For reconstructing the sequence, the full table is traversed backward, choosing at each step whether the optimal path came from a diagonal (match/substitute), left (insert), or above (delete).`,
  pseudocode: `procedure EditDistance(A, B)
    m = length(A)
    n = length(B)
    dp = (m+1) × (n+1) table

    // Base cases
    for i = 0 to m do dp[i][0] = i
    for j = 0 to n do dp[0][j] = j

    // Fill table
    for i = 1 to m do
        for j = 1 to n do
            if A[i-1] == B[j-1] then
                dp[i][j] = dp[i-1][j-1]   // No operation
            else
                dp[i][j] = 1 + min(
                    dp[i-1][j],      // Deletion
                    dp[i][j-1],      // Insertion
                    dp[i-1][j-1]     // Substitution
                )
            end if
        end for
    end for

    return dp[m][n]
end procedure`,
};

export default editDistance;
