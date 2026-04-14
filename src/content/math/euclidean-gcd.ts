import { Algorithm } from "@/lib/types";

const euclideanGcd: Algorithm = {
  slug: "euclidean-gcd",
  name: "Euclidean GCD",
  category: "math",
  description:
    "Find the greatest common divisor of two numbers using Euclid's ancient algorithm — the oldest known non-trivial algorithm.",
  timeComplexity: { best: "O(1)", average: "O(log(min(a,b)))", worst: "O(log(min(a,b)))" },
  spaceComplexity: "O(1)",
  explanation: `The Euclidean algorithm computes the greatest common divisor (GCD) of two integers — the largest number that divides both of them without a remainder. Described by Euclid around 300 BC in his Elements (Book VII, Propositions 1-2), it is the oldest known algorithm that is not trivial. It has survived over 2,300 years and remains one of the most important algorithms in mathematics and computer science.

The algorithm is based on the principle that gcd(a, b) = gcd(b, a mod b). This works because any common divisor of a and b must also divide a mod b (since a mod b = a - q·b for some quotient q). The algorithm repeatedly replaces the larger number with the remainder of dividing the larger by the smaller, until the remainder is zero. At that point, the non-zero number is the GCD.

For example, gcd(252, 105): 252 mod 105 = 42, then 105 mod 42 = 21, then 42 mod 21 = 0. So gcd(252, 105) = 21. The algorithm converges remarkably fast — the number of steps is at most proportional to the number of digits, giving O(log(min(a,b))) time. Gabriel Lamé proved in 1844 that the worst case occurs when the inputs are consecutive Fibonacci numbers.

The Extended Euclidean Algorithm also finds integers x and y satisfying Bézout's identity: ax + by = gcd(a, b). This extension is crucial in cryptography — it is used to compute modular multiplicative inverses, which are essential for RSA encryption, Diffie-Hellman key exchange, and elliptic curve cryptography. Without the Euclidean algorithm, modern public-key cryptography would not be practical.

Beyond cryptography, the GCD algorithm is used for simplifying fractions, computing least common multiples (lcm(a,b) = a·b/gcd(a,b)), polynomial GCD computation in computer algebra systems, and the continued fraction representation of real numbers. It also appears in music theory (for analyzing rhythm patterns) and in computational geometry (for rational arithmetic).`,
  pseudocode: `// Iterative version
procedure GCD(a, b)
    while b ≠ 0 do
        temp = b
        b = a mod b
        a = temp
    end while
    return a
end procedure

// Recursive version
procedure GCD_Recursive(a, b)
    if b == 0 then
        return a
    end if
    return GCD_Recursive(b, a mod b)
end procedure

// Extended Euclidean Algorithm
// Returns (gcd, x, y) such that a·x + b·y = gcd
procedure ExtendedGCD(a, b)
    if b == 0 then
        return (a, 1, 0)
    end if
    (g, x1, y1) = ExtendedGCD(b, a mod b)
    x = y1
    y = x1 - floor(a / b) · y1
    return (g, x, y)
end procedure`,
};

export default euclideanGcd;
