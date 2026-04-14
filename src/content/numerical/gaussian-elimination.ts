import { Algorithm } from "@/lib/types";

const gaussianElimination: Algorithm = {
  slug: "gaussian-elimination",
  name: "Gaussian Elimination",
  category: "numerical",
  description:
    "Solve systems of linear equations by transforming the augmented matrix to row echelon form through forward elimination and back substitution.",
  timeComplexity: { best: "O(n³)", average: "O(n³)", worst: "O(n³)" },
  spaceComplexity: "O(n²)",
  explanation: `Gaussian Elimination is a systematic method for solving systems of linear equations. Named after Carl Friedrich Gauss (though the method was known to Chinese mathematicians around 200 BC in the "Nine Chapters on the Mathematical Art"), it transforms the system's augmented matrix into row echelon form using elementary row operations, then solves by back substitution.

The algorithm has two phases. Forward elimination processes the matrix column by column. For each column (the "pivot column"), it identifies the pivot element (ideally the largest in magnitude for numerical stability — "partial pivoting"). It then uses the pivot to eliminate all entries below it in that column by subtracting appropriate multiples of the pivot row from each row below. After processing all columns, the matrix is in upper triangular (row echelon) form.

Back substitution then solves for the variables starting from the last equation (which has only one unknown) and working upward. Each equation has one more unknown than the one below it, but all unknowns below have already been determined, so each equation reduces to solving for a single variable. This produces the complete solution.

Partial pivoting (selecting the largest absolute value in the column as the pivot) is essential for numerical stability. Without pivoting, small pivot elements can amplify rounding errors catastrophically — a phenomenon called numerical instability. Complete pivoting (searching the entire submatrix) provides even better stability but is rarely needed in practice.

Gaussian Elimination is one of the most fundamental algorithms in computational science. It is used to solve systems of equations in engineering (structural analysis, circuit simulation, fluid dynamics), computer graphics (3D transformations, ray tracing), machine learning (linear regression), economics (input-output models), and physics (quantum mechanics). LU decomposition, a closely related algorithm, factors the matrix for efficient repeated solving with different right-hand sides.`,
  pseudocode: `procedure GaussianElimination(A, b)
    n = number of equations
    // Create augmented matrix [A|b]
    M = [A | b]    // n × (n+1) matrix

    // Forward Elimination
    for col = 0 to n - 1 do
        // Partial pivoting: find largest element in column
        max_row = col
        for row = col + 1 to n - 1 do
            if |M[row][col]| > |M[max_row][col]| then
                max_row = row
            end if
        end for
        swap rows M[col] and M[max_row]

        if M[col][col] == 0 then
            report "No unique solution"
            return
        end if

        // Eliminate entries below pivot
        for row = col + 1 to n - 1 do
            factor = M[row][col] / M[col][col]
            for j = col to n do
                M[row][j] = M[row][j] - factor × M[col][j]
            end for
        end for
    end for

    // Back Substitution
    x = array of size n
    for i = n - 1 downto 0 do
        x[i] = M[i][n]
        for j = i + 1 to n - 1 do
            x[i] = x[i] - M[i][j] × x[j]
        end for
        x[i] = x[i] / M[i][i]
    end for

    return x
end procedure`,
};

export default gaussianElimination;
