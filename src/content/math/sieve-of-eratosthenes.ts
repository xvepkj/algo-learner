import { Algorithm } from "@/lib/types";

const sieve: Algorithm = {
  slug: "sieve-of-eratosthenes",
  name: "Sieve of Eratosthenes",
  category: "math",
  description:
    "An ancient and elegant algorithm for finding all prime numbers up to a given limit by iteratively marking composites.",
  timeComplexity: { best: "O(n log log n)", average: "O(n log log n)", worst: "O(n log log n)" },
  spaceComplexity: "O(n)",
  explanation: `The Sieve of Eratosthenes is an ancient algorithm for finding all prime numbers up to a specified limit n. Attributed to the Greek mathematician Eratosthenes of Cyrene (circa 240 BC), it works by iteratively marking the multiples of each prime as composite (not prime). The numbers that remain unmarked after processing all primes up to √n are the primes.

The algorithm starts by creating a boolean array of size n+1, initially marking all entries as potentially prime (true). It then iterates from 2 (the first prime) upward. For each number p that is still marked as prime, it marks all multiples of p (starting from p²) as composite. The optimization of starting at p² works because smaller multiples of p will have already been marked by smaller primes. For example, when processing p=5, multiples 10=2×5, 15=3×5, 20=4×5 are already marked, so we start at 25=5².

The algorithm only needs to process primes up to √n, because any composite number ≤ n must have a prime factor ≤ √n. After the sieve completes, scanning the boolean array gives all primes up to n. The time complexity of O(n log log n) comes from the sum of n/p for all primes p ≤ n, which by Mertens' theorem equals approximately n · ln(ln(n)).

The Sieve of Eratosthenes is remarkably efficient in practice and is the method of choice for generating prime lists up to around 10^8. For larger ranges, segmented sieves process the range in cache-friendly blocks. The Sieve of Euler (linear sieve) achieves O(n) time by ensuring each composite is marked exactly once, but its constant factor is larger.

Prime numbers are fundamental to cryptography (RSA relies on the difficulty of factoring large composites), hash functions, random number generation, and pure mathematics. The sieve demonstrates that clever algorithm design can solve problems efficiently even with ancient techniques — its discovery predates the concept of algorithms by over two millennia.`,
  pseudocode: `procedure SieveOfEratosthenes(n)
    isPrime = boolean array of size (n + 1), all set to true
    isPrime[0] = false
    isPrime[1] = false

    for p = 2 to floor(sqrt(n)) do
        if isPrime[p] then
            // Mark all multiples of p as composite
            for multiple = p * p to n step p do
                isPrime[multiple] = false
            end for
        end if
    end for

    // Collect primes
    primes = empty list
    for i = 2 to n do
        if isPrime[i] then
            append i to primes
        end if
    end for

    return primes
end procedure`,
};

export default sieve;
