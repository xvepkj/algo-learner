import { Algorithm } from "@/lib/types";

const huffmanEncoding: Algorithm = {
  slug: "huffman-encoding",
  name: "Huffman Encoding",
  category: "greedy",
  description:
    "A greedy algorithm for lossless data compression that builds an optimal prefix-free binary code by assigning shorter codes to more frequent characters and longer codes to less frequent ones.",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
  },
  spaceComplexity: "O(n)",
  explanation: `Huffman Encoding is a foundational algorithm in data compression, invented by David Huffman in 1952 while he was a graduate student at MIT. It produces an optimal prefix-free variable-length encoding for a set of characters based on their frequencies of occurrence. The central idea is to assign shorter binary codes to characters that appear more frequently and longer codes to characters that appear less frequently, thereby minimizing the total number of bits needed to represent the data.

A prefix-free code (also called a prefix code) is one in which no codeword is a prefix of any other codeword. This property is essential because it allows the encoded data to be decoded unambiguously without needing delimiters between codewords. For example, if 'a' is encoded as "0" and 'b' as "01", the code is not prefix-free because "0" is a prefix of "01", creating ambiguity when decoding the sequence "01". Huffman codes are always prefix-free by construction.

The algorithm works by building a binary tree from the bottom up using a greedy strategy. First, compute the frequency of each character in the input. Create a leaf node for each character and place all nodes into a min-priority queue (min-heap) ordered by frequency. Then, repeatedly extract the two nodes with the lowest frequencies, create a new internal node with these two as children and a frequency equal to their sum, and insert the new node back into the priority queue. Continue until only one node remains -- this is the root of the Huffman tree.

Once the tree is built, binary codes are assigned by traversing from the root to each leaf: going left adds a "0" and going right adds a "1" (or vice versa, as long as the convention is consistent). The depth of each leaf in the tree determines the length of its code, and since less frequent characters end up deeper in the tree, they receive longer codes.

The greedy choice at each step is to combine the two lowest-frequency nodes. This works because we want the least frequent characters to be deepest in the tree (longest codes) and the most frequent characters to be shallowest (shortest codes). By always merging the two smallest, we ensure that low-frequency characters are pushed down while high-frequency characters stay near the root. This greedy strategy provably produces an optimal prefix-free code -- no other prefix-free code for the same set of characters and frequencies will use fewer total bits.

The time complexity is O(n log n) where n is the number of distinct characters. Building the initial min-heap takes O(n) time, and we perform n-1 merge operations, each requiring O(log n) time for the heap operations (two extractions and one insertion). The space complexity is O(n) for storing the tree and the priority queue.

Huffman Encoding is used in many real-world compression formats and standards. It is a component of DEFLATE (used in ZIP and gzip), JPEG image compression, MP3 audio compression, and many other file formats. While more modern entropy coding techniques like arithmetic coding can achieve slightly better compression ratios, Huffman coding remains widely used due to its simplicity, speed, and the fact that it is patent-free.`,
  pseudocode: `procedure huffmanEncoding(characters[], frequencies[])
    // Create a leaf node for each character
    Q = min-priority queue

    for i = 0 to length(characters) - 1 do
        node = new Node(char: characters[i], freq: frequencies[i])
        insert node into Q
    end for

    // Build the Huffman tree
    while size(Q) > 1 do
        left = extractMin(Q)
        right = extractMin(Q)

        parent = new Node(
            char: null,
            freq: left.freq + right.freq,
            left: left,
            right: right
        )

        insert parent into Q
    end while

    root = extractMin(Q)

    // Generate codes by traversing the tree
    codes = empty map
    generateCodes(root, "", codes)
    return codes
end procedure

procedure generateCodes(node, currentCode, codes)
    if node is a leaf then
        codes[node.char] = currentCode
        return
    end if

    generateCodes(node.left, currentCode + "0", codes)
    generateCodes(node.right, currentCode + "1", codes)
end procedure`,
};

export default huffmanEncoding;
