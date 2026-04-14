import { Algorithm } from "@/lib/types";

const knapsack: Algorithm = {
  slug: "knapsack",
  name: "0/1 Knapsack",
  category: "dynamic-programming",
  description:
    "A fundamental optimization problem where given a set of items with weights and values, the goal is to determine the maximum value that can be carried in a knapsack of limited capacity, with each item either fully included or excluded.",
  timeComplexity: {
    best: "O(nW)",
    average: "O(nW)",
    worst: "O(nW)",
  },
  spaceComplexity: "O(nW)",
  explanation: `The 0/1 Knapsack problem is one of the most important and widely studied problems in combinatorial optimization and dynamic programming. The problem is stated as follows: given n items, each with a weight w_i and a value v_i, and a knapsack with a maximum weight capacity W, determine the subset of items to include in the knapsack such that the total weight does not exceed W and the total value is maximized. The "0/1" in the name refers to the constraint that each item can either be taken (1) or left behind (0) -- partial items are not allowed.

A brute-force approach would enumerate all 2^n possible subsets of items, check which ones fit within the weight limit, and select the one with the highest total value. This exponential approach quickly becomes infeasible as the number of items grows. Dynamic programming provides a much more efficient solution by exploiting the problem's optimal substructure and overlapping subproblems.

The DP solution constructs a two-dimensional table dp[i][w], where i ranges from 0 to n (number of items considered) and w ranges from 0 to W (current capacity). The value dp[i][w] represents the maximum value achievable using the first i items with a knapsack capacity of w. The base cases are dp[0][w] = 0 for all w (no items means no value) and dp[i][0] = 0 for all i (zero capacity means nothing can be carried).

For each item i and capacity w, we make a binary decision. If the item's weight w_i exceeds the current capacity w, we cannot include it, so dp[i][w] = dp[i-1][w]. Otherwise, we choose the maximum of two options: (1) excluding the item, giving dp[i-1][w], or (2) including the item, giving v_i + dp[i-1][w - w_i]. This recurrence relation captures the essence of the problem: at each step, we decide whether including the current item leads to a better overall value than excluding it.

After filling the entire table, dp[n][W] contains the maximum achievable value. To determine which items were actually selected, we trace back through the table: starting at dp[n][W], if dp[i][w] differs from dp[i-1][w], then item i was included, and we move to dp[i-1][w - w_i]; otherwise, item i was skipped, and we move to dp[i-1][w].

The time complexity is O(nW), where n is the number of items and W is the knapsack capacity. This is called pseudo-polynomial because it depends on the numeric value of W rather than the number of bits needed to represent it. The space complexity is also O(nW) for the full table, but it can be reduced to O(W) by observing that each row of the table only depends on the previous row. By iterating through capacities in reverse order, we can reuse a single one-dimensional array.

The 0/1 Knapsack problem has wide-ranging applications including resource allocation, investment portfolio selection, cargo loading, cutting stock problems, and cryptography. It also forms the basis for understanding more complex variants such as the unbounded knapsack (items can be used multiple times), the bounded knapsack (limited copies of each item), and the multi-dimensional knapsack (multiple constraints).`,
  pseudocode: `procedure knapsack01(weights[], values[], n, W)
    // Create DP table
    dp = 2D array of size (n + 1) x (W + 1), initialized to 0

    for i = 1 to n do
        for w = 1 to W do
            if weights[i - 1] <= w then
                // Max of excluding or including item i
                dp[i][w] = max(
                    dp[i - 1][w],
                    values[i - 1] + dp[i - 1][w - weights[i - 1]]
                )
            else
                // Item too heavy, must exclude
                dp[i][w] = dp[i - 1][w]
            end if
        end for
    end for

    return dp[n][W]
end procedure

// Optional: trace back to find selected items
procedure findSelectedItems(dp, weights, n, W)
    selected = empty list
    w = W
    for i = n down to 1 do
        if dp[i][w] != dp[i - 1][w] then
            add item i to selected
            w = w - weights[i - 1]
        end if
    end for
    return selected
end procedure`,
};

export default knapsack;
