import { Algorithm } from "@/lib/types";

const sudokuSolver: Algorithm = {
  slug: "sudoku-solver",
  name: "Sudoku Solver",
  category: "backtracking",
  description:
    "Solve Sudoku puzzles by trying numbers in empty cells and backtracking when constraints are violated.",
  timeComplexity: {
    best: "O(1)",
    average: "O(9^m)",
    worst: "O(9^81)",
  },
  spaceComplexity: "O(81)",
  explanation: `A Sudoku solver using backtracking is one of the most intuitive demonstrations of the backtracking paradigm. Sudoku is a constraint satisfaction puzzle where a 9×9 grid must be filled with digits 1-9 such that each row, each column, and each of the nine 3×3 sub-boxes contains all digits from 1 to 9 exactly once. The puzzle starts with some cells pre-filled, and the solver must find values for the remaining empty cells.

The backtracking approach is systematic: find the first empty cell, try placing digits 1 through 9. For each digit, check if it violates any Sudoku constraint (same digit in the row, column, or 3×3 box). If the digit is valid, place it and recursively move to the next empty cell. If all digits 1-9 fail for a cell, backtrack to the previous cell and try the next digit there. This process continues until either all cells are filled (success) or we've exhausted all possibilities (no solution).

The validation check is the key operation. For each candidate digit in a cell (row, col), we must verify: (1) the digit doesn't appear in the same row, (2) the digit doesn't appear in the same column, and (3) the digit doesn't appear in the same 3×3 box. The box is identified by (row/3, col/3). Using sets for each row, column, and box makes validation O(1).

While the worst-case complexity is exponential (O(9^81) if every cell were empty), real Sudoku puzzles have enough given digits to constrain the search dramatically. Techniques like constraint propagation — eliminating impossible values before trying them — can speed up the solver significantly. The "naked singles" strategy fills cells that have only one possible value, while "hidden singles" find digits that can only go in one place within a row/column/box.

Sudoku solving connects to deep results in computational complexity. Generalized Sudoku (n²×n² grids) is NP-complete, meaning no polynomial-time algorithm is known. The puzzle's popularity (modern Sudoku was popularized by Nikoli in Japan in 1986 and went global around 2005) has made it an excellent teaching tool for constraint satisfaction, backtracking, and even SAT solvers. Competitive Sudoku solvers use sophisticated combinations of logic-based techniques and limited backtracking.`,
  pseudocode: `procedure solveSudoku(board)
    cell = findEmptyCell(board)
    if cell is null then
        return true    // All cells filled - solved!
    end if

    (row, col) = cell

    for num = 1 to 9 do
        if isValid(board, row, col, num) then
            board[row][col] = num

            if solveSudoku(board) then
                return true
            end if

            board[row][col] = EMPTY    // Backtrack
        end if
    end for

    return false    // No valid number for this cell
end procedure

procedure isValid(board, row, col, num)
    // Check row
    for j = 0 to 8 do
        if board[row][j] == num then return false
    end for

    // Check column
    for i = 0 to 8 do
        if board[i][col] == num then return false
    end for

    // Check 3x3 box
    boxRow = (row / 3) * 3
    boxCol = (col / 3) * 3
    for i = boxRow to boxRow + 2 do
        for j = boxCol to boxCol + 2 do
            if board[i][j] == num then return false
        end for
    end for

    return true
end procedure

procedure findEmptyCell(board)
    for i = 0 to 8 do
        for j = 0 to 8 do
            if board[i][j] == EMPTY then
                return (i, j)
            end if
        end for
    end for
    return null
end procedure`,
};

export default sudokuSolver;
