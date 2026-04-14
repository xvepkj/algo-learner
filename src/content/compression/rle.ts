import { Algorithm } from "@/lib/types";

const rle: Algorithm = {
  slug: "rle",
  name: "Run-Length Encoding",
  category: "compression",
  description:
    "The simplest compression algorithm that replaces consecutive identical elements with a count and value pair.",
  timeComplexity: {
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(n)",
  explanation: `Run-Length Encoding (RLE) is one of the simplest and oldest forms of data compression. The basic idea is straightforward: if a sequence of data contains consecutive runs of the same value, replace each run with just two values — the count and the value itself. For example, the string "AAABBBCCDDDDAA" becomes "3A3B2C4D2A", reducing 14 characters to 10.

RLE is most effective when the data contains many long runs of repeated values. It was historically important in early computer graphics, where images often contained large areas of the same color. The PCX image format, early fax machines (ITU T.4), and the BMP file format all use variants of RLE. In modern computing, RLE is still used as a component in more sophisticated compression schemes and in specialized applications.

The algorithm works in a single pass through the input. It maintains a count of how many times the current character has been seen consecutively. When a different character is encountered (or the maximum count is reached), it outputs the count and character, then resets. Decompression is equally simple: read each count-value pair and repeat the value that many times.

RLE can actually make data larger if there are few consecutive repetitions. For the string "ABCDEF", RLE would produce "1A1B1C1D1E1F", which is twice as long. For this reason, RLE is typically used only when the data is known to contain runs (like pixel data, DNA sequences with repeated bases, or sensor readings), or as a preprocessing step combined with other transforms like the Burrows-Wheeler Transform (BWT), which rearranges data to create longer runs before applying RLE.

Despite its simplicity, RLE teaches fundamental compression concepts: exploiting statistical redundancy in data, the trade-off between compression ratio and computational cost, and the possibility that compression can increase data size for unfavorable inputs.`,
  pseudocode: `// Encoding
procedure RLE_Encode(input)
    output = empty list
    i = 0

    while i < length(input) do
        current = input[i]
        count = 1

        while i + count < length(input)
              and input[i + count] == current do
            count = count + 1
        end while

        append (count, current) to output
        i = i + count
    end while

    return output
end procedure

// Decoding
procedure RLE_Decode(encoded)
    output = empty string

    for each (count, value) in encoded do
        repeat count times:
            append value to output
    end for

    return output
end procedure`,
};

export default rle;
