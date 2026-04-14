import { Algorithm } from "@/lib/types";

const lz77: Algorithm = {
  slug: "lz77",
  name: "LZ77 Compression",
  category: "compression",
  description:
    "A sliding-window compression algorithm that replaces repeated data sequences with references to earlier occurrences, forming the basis of gzip, PNG, and ZIP formats.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n·w)",
    worst: "O(n·w)",
  },
  spaceComplexity: "O(w)",
  explanation: `LZ77, published by Abraham Lempel and Jacob Ziv in 1977, is one of the most influential data compression algorithms ever created. It belongs to the family of dictionary-based compression methods and works by replacing repeated occurrences of data with references to a single copy that appeared earlier in the uncompressed data stream. These references take the form of (offset, length, next character) tuples, where the offset points back to where the match begins, the length indicates how many characters matched, and the next character is the first character after the match.

The algorithm operates using a sliding window that consists of two parts: a search buffer (also called the dictionary or history buffer) containing recently processed data, and a look-ahead buffer containing data yet to be compressed. At each step, the algorithm searches the search buffer for the longest string that matches the beginning of the look-ahead buffer. If a match is found, it outputs a reference to that match; otherwise, it outputs the literal character. The window then slides forward by the number of characters encoded.

The key insight behind LZ77 is that natural data — whether text, code, or binary files — contains many repeated patterns. English text repeats common words and phrases. Source code repeats variable names and syntax patterns. Binary data often contains repeated structures. By exploiting these repetitions with backward references, LZ77 can achieve significant compression ratios without any prior knowledge of the data's statistical properties.

LZ77 forms the foundation of the DEFLATE algorithm, which is used in gzip, zlib, and the ZIP archive format. It is also the basis for compression in PNG images and HTTP compression. Modern variants like LZ4 and Snappy trade compression ratio for extreme decompression speed, making them popular for real-time applications like database storage and network protocols. The algorithm's patent-free status (unlike LZW) contributed to its widespread adoption in open standards.

The time complexity depends on the window size w and input length n. For each position, the algorithm must search the window for the longest match, which in the naive implementation takes O(w) time. Practical implementations use hash tables or suffix trees to speed up match finding. The space complexity is O(w) for maintaining the sliding window.`,
  pseudocode: `procedure LZ77_Compress(input, window_size, lookahead_size)
    pos = 0
    output = empty list

    while pos < length(input) do
        best_offset = 0
        best_length = 0

        // Search for longest match in the window
        search_start = max(0, pos - window_size)
        for i = search_start to pos - 1 do
            length = 0
            while length < lookahead_size
                  and pos + length < length(input)
                  and input[i + length] == input[pos + length] do
                length = length + 1
            end while

            if length > best_length then
                best_offset = pos - i
                best_length = length
            end if
        end for

        if best_length > 0 then
            next_char = input[pos + best_length]
            append (best_offset, best_length, next_char) to output
            pos = pos + best_length + 1
        else
            append (0, 0, input[pos]) to output
            pos = pos + 1
        end if
    end while

    return output
end procedure`,
};

export default lz77;
