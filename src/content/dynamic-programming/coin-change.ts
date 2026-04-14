import { Algorithm } from "@/lib/types";

const coinChange: Algorithm = {
  slug: "coin-change",
  name: "Coin Change Problem",
  category: "dynamic-programming",
  description:
    "Find the minimum number of coins needed to make a given amount, a classic unbounded knapsack variant.",
  timeComplexity: { best: "O(n·amount)", average: "O(n·amount)", worst: "O(n·amount)" },
  spaceComplexity: "O(amount)",
  explanation: `The Coin Change problem asks: given a set of coin denominations and a target amount, what is the minimum number of coins needed to make that amount? Each coin denomination can be used unlimited times. For example, with coins [1, 3, 4] and amount 6, the answer is 2 (using two coins of value 3), not 3 (using 4+1+1).

This is a classic dynamic programming problem that demonstrates optimal substructure beautifully. Define dp[i] as the minimum coins needed to make amount i. For each amount from 1 to the target, we consider every coin denomination c. If c ≤ i, then dp[i] = min(dp[i], dp[i - c] + 1) — we use one coin of value c and then need the optimal solution for the remaining amount i - c. Base case: dp[0] = 0 (zero coins needed for amount zero).

The greedy approach (always pick the largest coin) doesn't work in general. With coins [1, 3, 4] and amount 6, greedy picks 4+1+1 = 3 coins, while the optimal is 3+3 = 2 coins. This is why dynamic programming is necessary — it considers all possibilities and finds the true optimum.

The Coin Change problem is a special case of the unbounded knapsack problem, where each item (coin) has unlimited supply. It also has connections to number theory — the number of ways to make change (counting problem rather than optimization) is related to partition functions studied by Euler and Ramanujan. The optimization variant we describe here is more commonly asked in technical interviews and algorithm courses.

Real-world applications include vending machine change-making, currency exchange optimization, and resource allocation problems. A variant counts the total number of ways to make change (rather than minimum coins), which uses a similar DP formulation but with addition instead of minimum. The problem generalizes to other resource allocation scenarios where items come in fixed sizes and must fill a capacity exactly.`,
  pseudocode: `procedure CoinChange(coins, amount)
    dp = array of size (amount + 1), initialized to INFINITY
    dp[0] = 0

    for i = 1 to amount do
        for each coin in coins do
            if coin <= i and dp[i - coin] + 1 < dp[i] then
                dp[i] = dp[i - coin] + 1
            end if
        end for
    end for

    if dp[amount] == INFINITY then
        return -1    // Cannot make this amount
    end if

    return dp[amount]
end procedure`,
};

export default coinChange;
