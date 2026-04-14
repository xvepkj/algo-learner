import { Algorithm } from "@/lib/types";

const rabinKarp: Algorithm = {
  slug: "rabin-karp",
  name: "Rabin-Karp Algorithm",
  category: "string",
  description:
    "A string matching algorithm that uses rolling hash functions to efficiently find pattern occurrences in text.",
  timeComplexity: {
    best: "O(n + m)",
    average: "O(n + m)",
    worst: "O(n·m)",
  },
  spaceComplexity: "O(1)",
  explanation: `The Rabin-Karp algorithm, created by Richard Karp and Michael Rabin in 1987, is a string-searching algorithm that uses hashing to find patterns in text. Instead of comparing the pattern character by character at every position (as the naive algorithm does), it computes a hash value for the pattern and for each window of text of the same length. If the hash values match, it performs a character-by-character comparison to confirm the match (since different strings can have the same hash — a "collision" or "spurious hit").

The key innovation is the use of a rolling hash function that can be updated in O(1) time as the window slides one position to the right. The most common rolling hash is the Rabin fingerprint, which treats the string as a polynomial evaluated modulo a prime number: hash("abc") = (a·d² + b·d + c) mod q, where d is the size of the alphabet and q is a prime. When sliding the window right by one position, the new hash is computed from the old hash by subtracting the contribution of the leftmost character, multiplying by d, and adding the new rightmost character.

The average-case time complexity is O(n + m) because, with a good hash function, spurious hits are rare. The worst case of O(n·m) occurs when every hash matches but the actual strings differ — for example, searching for "AAA" in "AAAAAA" with a poor hash function. In practice, choosing a large prime q makes collisions extremely unlikely.

Rabin-Karp's unique strength is its ability to search for multiple patterns simultaneously. By computing the hash of each pattern, we can check all patterns at each text position with a single hash lookup. This makes it ideal for plagiarism detection (checking a document against many known sources), intrusion detection systems (matching multiple attack signatures), and bioinformatics (searching for multiple DNA motifs).

The algorithm is also important theoretically as one of the earliest applications of randomized algorithms to string matching, and it demonstrates how hash functions can transform string comparison from a character-by-character operation into a numerical one.`,
  pseudocode: `procedure RabinKarp(text, pattern)
    n = length(text)
    m = length(pattern)
    d = 256            // alphabet size
    q = 101            // a prime number
    h = d^(m-1) mod q  // hash multiplier for leading digit
    p = 0              // hash of pattern
    t = 0              // hash of current text window
    matches = empty list

    // Compute initial hashes
    for i = 0 to m - 1 do
        p = (d * p + pattern[i]) mod q
        t = (d * t + text[i]) mod q
    end for

    // Slide window over text
    for s = 0 to n - m do
        if p == t then
            // Hash match — verify character by character
            if text[s..s+m-1] == pattern then
                add s to matches
            end if
        end if

        // Compute rolling hash for next window
        if s < n - m then
            t = (d * (t - text[s] * h) + text[s + m]) mod q
            if t < 0 then t = t + q
        end if
    end for

    return matches
end procedure`,
};

export default rabinKarp;
