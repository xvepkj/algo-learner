import { Algorithm } from "@/lib/types";

const lzw: Algorithm = {
  slug: "lzw",
  name: "LZW Compression",
  category: "compression",
  description:
    "A dictionary-based compression algorithm that builds a translation table from the input data, used in the GIF image format and early Unix compress utility.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(2^k)",
  explanation: `LZW (Lempel-Ziv-Welch) is a universal lossless data compression algorithm created by Terry Welch in 1984 as an improvement to the LZ78 algorithm developed by Abraham Lempel and Jacob Ziv in 1978. Unlike LZ77's sliding window approach, LZW builds an explicit dictionary of strings encountered in the input, assigning each a numeric code. This dictionary starts with all single-character entries and grows as new multi-character strings are discovered during compression.

The compression process reads the input one character at a time, building up the current string. At each step, it checks whether the current string plus the next character exists in the dictionary. If it does, the algorithm extends the current string. If it doesn't, the algorithm outputs the code for the current string, adds the new (longer) string to the dictionary, and resets the current string to just the new character. This elegant approach means the dictionary is built adaptively — no pre-analysis of the input is needed.

A remarkable property of LZW is that the decompressor can reconstruct the dictionary from the compressed data alone, without needing to transmit the dictionary separately. The decompressor starts with the same initial dictionary (all single characters) and builds it up in sync with the compressor. There is one edge case (the "cScSc" problem) where the decompressor encounters a code not yet in its dictionary, but this is handled by a well-known special case rule.

LZW became widely known through its use in the GIF image format (1987) and the Unix compress utility. However, Unisys held a patent on LZW (US Patent 4,558,302), which caused significant controversy in the 1990s when Unisys began enforcing licensing fees. This patent dispute was a major factor in the development of the PNG image format as a patent-free alternative using DEFLATE (LZ77-based) compression. The LZW patents expired in 2003-2004.

LZW works best on data with repeated patterns and long matching strings. It is particularly effective on text and structured data. The dictionary size is bounded by 2^k where k is the code width (typically 12 bits, allowing 4096 entries). When the dictionary fills up, implementations either freeze it, clear it and start over, or use other strategies.`,
  pseudocode: `procedure LZW_Compress(input)
    // Initialize dictionary with all single characters
    dictionary = map of single characters to codes 0..255
    next_code = 256

    current = first character of input
    output = empty list

    for each character c in input[1..end] do
        candidate = current + c

        if candidate is in dictionary then
            current = candidate
        else
            append dictionary[current] to output
            dictionary[candidate] = next_code
            next_code = next_code + 1
            current = c
        end if
    end for

    append dictionary[current] to output
    return output
end procedure

procedure LZW_Decompress(codes)
    dictionary = map of codes 0..255 to single characters
    next_code = 256

    current = dictionary[codes[0]]
    output = current

    for each code in codes[1..end] do
        if code is in dictionary then
            entry = dictionary[code]
        else
            // Special case: code not yet added
            entry = current + current[0]
        end if

        output = output + entry
        dictionary[next_code] = current + entry[0]
        next_code = next_code + 1
        current = entry
    end for

    return output
end procedure`,
};

export default lzw;
