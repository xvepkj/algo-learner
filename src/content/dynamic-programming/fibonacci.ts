import { Algorithm } from "@/lib/types";

const fibonacci: Algorithm = {
  slug: "fibonacci",
  name: "Fibonacci Sequence (DP)",
  category: "dynamic-programming",
  description:
    "A classic dynamic programming problem that computes the nth Fibonacci number by storing previously computed values to avoid redundant calculations.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(n)",
  explanation: `The Fibonacci sequence is one of the most well-known sequences in mathematics and computer science. Each number in the sequence is the sum of the two preceding ones, starting from 0 and 1. The sequence begins 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, and so on. While the definition is simple, computing Fibonacci numbers efficiently introduces fundamental concepts in dynamic programming.

A naive recursive approach to computing the nth Fibonacci number has exponential time complexity of O(2^n). This is because the recursion tree branches into two subproblems at each step, and many subproblems are computed repeatedly. For example, computing F(5) requires computing F(3) twice and F(2) three times. As n grows, this redundancy becomes catastrophic, making the naive approach impractical for even moderately large values of n.

Dynamic programming solves this problem elegantly by storing the results of subproblems so they are computed only once. There are two main approaches: top-down (memoization) and bottom-up (tabulation). In the top-down approach, we use a recursive function with a cache (usually a hash map or array) that stores each Fibonacci number once it has been computed. Before computing F(k), we check whether the result is already in the cache. If so, we return it immediately; otherwise, we compute it, store it, and return it.

The bottom-up approach builds the solution iteratively, starting from the base cases F(0) = 0 and F(1) = 1, and computing each subsequent value in order up to F(n). This avoids the overhead of recursion and is typically preferred in practice. We allocate an array of size n+1, set the base cases, and fill in each entry as the sum of the two preceding entries.

A further optimization reduces space complexity to O(1) by observing that at any point we only need the two most recent values to compute the next one. Instead of maintaining the full table, we keep two variables and update them iteratively. This space-optimized version is the most efficient approach for simply computing the nth Fibonacci number.

The Fibonacci problem is a cornerstone example in dynamic programming education because it clearly illustrates the concepts of overlapping subproblems and optimal substructure. Overlapping subproblems means the same subproblems appear multiple times in the recursion tree. Optimal substructure means the solution to a larger problem can be constructed from solutions to its subproblems. These two properties are the hallmarks of problems that benefit from dynamic programming, and recognizing them is key to applying DP to more complex problems like the knapsack problem, longest common subsequence, and edit distance.`,
  pseudocode: `procedure fibonacciDP(n)
    if n <= 1 then
        return n
    end if

    // Bottom-up tabulation approach
    dp = array of size (n + 1)
    dp[0] = 0
    dp[1] = 1

    for i = 2 to n do
        dp[i] = dp[i - 1] + dp[i - 2]
    end for

    return dp[n]
end procedure

// Space-optimized version
procedure fibonacciOptimized(n)
    if n <= 1 then
        return n
    end if

    prev2 = 0
    prev1 = 1

    for i = 2 to n do
        current = prev1 + prev2
        prev2 = prev1
        prev1 = current
    end for

    return prev1
end procedure`,
};

export default fibonacci;
