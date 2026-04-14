import { Algorithm } from "@/lib/types";

const nQueens: Algorithm = {
  slug: "n-queens",
  name: "N-Queens Problem",
  category: "backtracking",
  description:
    "Place N queens on an N×N chessboard so that no two queens threaten each other, using backtracking to explore and prune the search space.",
  timeComplexity: {
    best: "O(N!)",
    average: "O(N!)",
    worst: "O(N!)",
  },
  spaceComplexity: "O(N²)",
  explanation: `The N-Queens problem is a classic combinatorial puzzle that asks: how can N chess queens be placed on an N×N chessboard so that no two queens attack each other? Since queens can attack along rows, columns, and diagonals, this means no two queens can share the same row, column, or diagonal. The problem was first posed for 8 queens by chess composer Max Bezzel in 1848, and the generalized N-Queens version has become one of the most famous examples of backtracking algorithms.

The backtracking approach works by placing queens one row at a time, starting from the first row. For each row, we try placing a queen in each column. Before placing, we check if the position is safe — meaning no previously placed queen can attack this position. If it's safe, we place the queen and move to the next row. If we successfully place queens in all rows, we've found a solution. If we reach a row where no column is safe, we backtrack — remove the queen from the previous row and try the next column there.

The safety check requires verifying three conditions: no queen in the same column, no queen on the same left diagonal (row - column is constant), and no queen on the same right diagonal (row + column is constant). Using sets or arrays to track occupied columns and diagonals makes this check O(1) instead of O(N).

The N-Queens problem is a canonical example of constraint satisfaction problems (CSPs). It demonstrates how backtracking with pruning dramatically reduces the search space compared to brute force. Without pruning, we would need to check all N^N possible placements. With row-by-row placement and column/diagonal checking, the effective search space is reduced to approximately N! configurations. Further optimizations like forward checking and arc consistency can prune even more.

The problem has connections to many areas: it appears in VLSI testing, parallel memory storage schemes, and as a benchmark for constraint programming systems. The number of solutions grows rapidly — the 8-Queens problem has 92 solutions, while 14-Queens has 365,596 solutions. Determining the exact number of solutions for large N remains an active area of combinatorial research.`,
  pseudocode: `procedure solveNQueens(N)
    board = N×N array initialized to empty
    if placeQueens(board, 0, N) then
        return board
    else
        return "No solution exists"
    end if
end procedure

procedure placeQueens(board, row, N)
    if row == N then
        return true    // All queens placed successfully
    end if

    for col = 0 to N - 1 do
        if isSafe(board, row, col, N) then
            board[row][col] = QUEEN

            if placeQueens(board, row + 1, N) then
                return true
            end if

            board[row][col] = EMPTY    // Backtrack
        end if
    end for

    return false    // No valid position in this row
end procedure

procedure isSafe(board, row, col, N)
    // Check column above
    for i = 0 to row - 1 do
        if board[i][col] == QUEEN then return false
    end for

    // Check upper-left diagonal
    i = row - 1, j = col - 1
    while i >= 0 and j >= 0 do
        if board[i][j] == QUEEN then return false
        i = i - 1, j = j - 1
    end while

    // Check upper-right diagonal
    i = row - 1, j = col + 1
    while i >= 0 and j < N do
        if board[i][j] == QUEEN then return false
        i = i - 1, j = j + 1
    end while

    return true
end procedure`,
};

export default nQueens;
