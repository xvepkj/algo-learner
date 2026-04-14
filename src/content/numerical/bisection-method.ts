import { Algorithm } from "@/lib/types";

const bisectionMethod: Algorithm = {
  slug: "bisection-method",
  name: "Bisection Method",
  category: "numerical",
  description:
    "Find roots of continuous functions by repeatedly halving an interval where the function changes sign — simple, robust, and always convergent.",
  timeComplexity: { best: "O(log((b-a)/ε))", average: "O(log((b-a)/ε))", worst: "O(log((b-a)/ε))" },
  spaceComplexity: "O(1)",
  explanation: `The Bisection Method is a root-finding algorithm that repeatedly bisects an interval and selects the subinterval where a root must lie. It relies on the Intermediate Value Theorem: if a continuous function f changes sign on an interval [a, b] (i.e., f(a) and f(b) have opposite signs), then there must be at least one root in that interval. The method is also known as the binary search method or interval halving method.

At each iteration, the midpoint c = (a + b) / 2 is computed and f(c) is evaluated. If f(c) has the same sign as f(a), the root lies in [c, b], so we set a = c. Otherwise, the root lies in [a, c], so we set b = c. Each iteration halves the interval, so after k iterations, the interval width is (b-a)/2^k. The algorithm stops when this width is below a desired tolerance ε, guaranteeing the root is found to within that accuracy.

The method's greatest strength is its reliability: it always converges, provided the initial interval contains a root (sign change). This makes it a "last resort" method when faster but less robust methods (like Newton's) might fail. The convergence rate is linear — each iteration adds approximately one bit of precision. While this is slower than Newton's quadratic convergence, the guaranteed convergence makes bisection invaluable in safety-critical applications.

In practice, bisection is often combined with faster methods. The Brent's method (1973) uses a combination of bisection, secant method, and inverse quadratic interpolation — it has the reliability of bisection with near-quadratic convergence when possible. Many numerical libraries use this hybrid approach as their default root-finding algorithm.

The bisection method appears in engineering (finding operating points of circuits, determining material stress thresholds), finance (computing implied volatility of options, finding interest rates), physics (finding energy eigenvalues in quantum mechanics), and computer science (binary search is essentially the bisection method applied to discrete sorted data).`,
  pseudocode: `procedure Bisection(f, a, b, tolerance, max_iter)
    // Precondition: f(a) and f(b) have opposite signs
    if f(a) × f(b) > 0 then
        report "No sign change in [a, b]"
        return error
    end if

    for i = 1 to max_iter do
        c = (a + b) / 2    // Midpoint

        if f(c) == 0 or (b - a) / 2 < tolerance then
            return c    // Root found
        end if

        if f(c) has same sign as f(a) then
            a = c
        else
            b = c
        end if
    end for

    return (a + b) / 2    // Best approximation
end procedure`,
};

export default bisectionMethod;
