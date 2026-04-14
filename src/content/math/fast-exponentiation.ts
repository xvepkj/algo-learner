import { Algorithm } from "@/lib/types";

const fastExp: Algorithm = {
  slug: "fast-exponentiation",
  name: "Fast Exponentiation",
  category: "math",
  description:
    "Compute a^n in O(log n) time by repeated squaring, essential for cryptographic computations and modular arithmetic.",
  timeComplexity: { best: "O(log n)", average: "O(log n)", worst: "O(log n)" },
  spaceComplexity: "O(1)",
  explanation: `Fast Exponentiation (also called Binary Exponentiation or Exponentiation by Squaring) computes a^n in O(log n) multiplications instead of the naive O(n). The key insight is to decompose the exponent n into its binary representation and use the identity a^(2k) = (a^k)², reducing the problem by half at each step.

For example, to compute 3^13: since 13 = 1101 in binary (8+4+1), we have 3^13 = 3^8 · 3^4 · 3^1. We compute the successive squares 3^1=3, 3^2=9, 3^4=81, 3^8=6561, and multiply together those corresponding to 1-bits in the exponent: 3 × 81 × 6561 = 1,594,323. This required only 5 multiplications instead of 12.

The iterative algorithm processes the exponent bit by bit from least significant to most significant. It maintains a running result (initially 1) and the current base (initially a). At each step, if the current bit of n is 1, multiply the result by the current base. Then square the base and right-shift n. This continues until n becomes 0.

Fast exponentiation is absolutely critical in modern cryptography. RSA encryption and decryption require computing m^e mod n where e can be thousands of bits long. Without fast exponentiation, RSA would be computationally infeasible. The modular version computes (a^n) mod m by taking the modulus at each step to keep numbers manageable. It is also used in Diffie-Hellman key exchange, elliptic curve cryptography, and primality testing (Miller-Rabin).

Beyond cryptography, fast exponentiation applies to matrix exponentiation (computing the n-th Fibonacci number in O(log n) time), computing large powers in competitive programming, and polynomial evaluation. The technique generalizes to any associative operation — it can efficiently compute the n-th power of any element in a monoid.`,
  pseudocode: `// Iterative version
procedure FastPow(base, exp)
    result = 1
    while exp > 0 do
        if exp is odd then          // exp & 1 == 1
            result = result × base
        end if
        base = base × base          // Square the base
        exp = floor(exp / 2)        // Right shift
    end while
    return result
end procedure

// Modular version (for cryptography)
procedure ModPow(base, exp, mod)
    result = 1
    base = base mod mod
    while exp > 0 do
        if exp is odd then
            result = (result × base) mod mod
        end if
        exp = floor(exp / 2)
        base = (base × base) mod mod
    end while
    return result
end procedure`,
};

export default fastExp;
