import { Algorithm } from "@/lib/types";

const linearSearch: Algorithm = {
  slug: "linear-search",
  name: "Linear Search",
  category: "searching",
  description:
    "A straightforward search algorithm that checks every element in a collection sequentially until the target is found or the collection is exhausted.",
  timeComplexity: {
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  spaceComplexity: "O(1)",
  explanation: `Linear search, also known as sequential search, is the simplest searching algorithm. It works by examining each element in a collection one by one, starting from the first element and moving forward until either the target value is found or every element has been checked. Because it makes no assumptions about the ordering of the data, it works on both sorted and unsorted collections.

The algorithm begins at the first element and compares it to the target value. If they match, the search is complete and the index is returned. If they do not match, the algorithm advances to the next element and repeats the comparison. This continues until a match is found or the end of the collection is reached, in which case the algorithm reports that the target is not present.

Linear search is the go-to choice when the dataset is small, the collection is unsorted, or the search is a one-time operation where the overhead of sorting would outweigh the benefit of a faster search. It is also the only option for data structures that do not support random access, such as linked lists or streaming data.

In terms of complexity, the best case is O(1) -- the target happens to be the very first element. The average case is O(n/2), which simplifies to O(n), because on average you need to inspect half the elements before finding the target. The worst case is O(n), occurring when the target is the last element or is not present at all. Space complexity is O(1) since the algorithm only needs a single index variable regardless of input size.

Key edge cases to consider: an empty collection should immediately return "not found"; if the collection contains duplicate values, linear search naturally returns the first occurrence; and if the target is not present, you must ensure the algorithm terminates cleanly after inspecting every element.

Despite its simplicity, linear search has practical advantages. It requires no preprocessing, works on any iterable data structure, and its constant-factor overhead is very low. For small arrays (roughly fewer than 20-30 elements), linear search often outperforms binary search in practice due to CPU cache locality and the absence of comparison overhead from maintaining bounds.`,
  pseudocode: `function linearSearch(array, target):
    for i from 0 to length(array) - 1:
        if array[i] == target:
            return i
    return -1`,
};

export default linearSearch;
