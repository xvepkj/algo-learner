import { Algorithm } from "@/lib/types";

const newtonsMethod: Algorithm = {
  slug: "newtons-method",
  name: "Newton's Method",
  category: "math",
  description:
    "An iterative root-finding algorithm that uses tangent line approximation to converge quadratically to a function's root.",
  timeComplexity: { best: "O(1)", average: "O(log n) iterations", worst: "May not converge" },
  spaceComplexity: "O(1)",
  explanation: `Newton's Method (also called Newton-Raphson method) is an iterative algorithm for finding roots of equations — values of x where f(x) = 0. Developed by Isaac Newton around 1669 and refined by Joseph Raphson in 1690, it is one of the most important algorithms in numerical analysis, combining simplicity with remarkable efficiency.

The method starts with an initial guess x₀ and iteratively refines it using the formula: x_{n+1} = x_n - f(x_n) / f'(x_n). Geometrically, at each step we draw the tangent line to the curve at the current point and use where that tangent crosses the x-axis as our next approximation. Since the tangent is a linear approximation to the curve, and curves become increasingly linear as we zoom in, each iteration typically gets much closer to the root.

When it converges, Newton's Method exhibits quadratic convergence — the number of correct digits roughly doubles with each iteration. This means that starting from a reasonable guess, we reach machine precision in just a handful of steps. For example, finding √10 starting from x₀=5: after just 4 iterations, we have 15+ digits of accuracy. This quadratic convergence makes Newton's Method the algorithm of choice when high precision is needed.

However, convergence is not guaranteed. The method can fail if f'(x) = 0 at some iteration (division by zero), if the initial guess is too far from the root, or if the function has pathological behavior (oscillation, divergence). Multiple roots, inflection points, and discontinuities can all cause problems. In practice, these issues are managed by choosing good initial guesses, adding safeguards, and combining Newton's method with bracketing methods.

Newton's Method is ubiquitous in engineering and science. It is used to solve nonlinear equations in circuit simulation (SPICE), structural analysis (finite element methods), fluid dynamics, and optimization (where finding f'(x)=0 is itself a root-finding problem). The fast inverse square root algorithm used in computer graphics (famously in Quake III) uses a single Newton iteration. Modern processors use Newton iterations internally for division and square root instructions.`,
  pseudocode: `// Find x such that f(x) = 0
procedure NewtonsMethod(f, f_prime, x0, tolerance, max_iter)
    x = x0

    for i = 1 to max_iter do
        fx = f(x)
        fpx = f_prime(x)

        if |fpx| < epsilon then
            report "Derivative too small"
            return x
        end if

        x_new = x - fx / fpx

        if |x_new - x| < tolerance then
            return x_new    // Converged
        end if

        x = x_new
    end for

    report "Did not converge in max_iter iterations"
    return x
end procedure

// Example: Finding square root of a
// f(x) = x² - a, f'(x) = 2x
// x_{n+1} = x_n - (x_n² - a) / (2·x_n)
//         = (x_n + a/x_n) / 2
procedure Sqrt(a, tolerance)
    x = a / 2    // Initial guess
    while |x² - a| > tolerance do
        x = (x + a / x) / 2
    end while
    return x
end procedure`,
};

export default newtonsMethod;
