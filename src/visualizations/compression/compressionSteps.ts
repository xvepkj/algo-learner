import { VisualizationStep } from "@/lib/types";

export function rleSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const input = "AAABBBCCDDDDAA";
  const chars = input.split("");
  const encoded: string[] = [];

  steps.push({
    array: chars.map(c => c.charCodeAt(0)),
    highlights: {},
    description: `RLE: Encoding "${input}". Scan for consecutive runs.`,
  });

  let i = 0;
  while (i < chars.length) {
    const ch = chars[i];
    let count = 1;
    while (i + count < chars.length && chars[i + count] === ch) count++;

    const h: Record<number, string> = {};
    for (let k = i; k < i + count; k++) h[k] = "match";
    encoded.push(`${count}${ch}`);

    steps.push({
      array: chars.map(c => c.charCodeAt(0)),
      highlights: h,
      description: `Found run of '${ch}' × ${count}. Output: "${encoded.join("")}"`,
      codeLine: 4,
    });

    i += count;
  }

  steps.push({
    array: chars.map(c => c.charCodeAt(0)),
    highlights: {},
    description: `RLE complete! "${input}" → "${encoded.join("")}" (${input.length} → ${encoded.join("").length} chars)`,
  });

  return steps;
}

export function lz77Steps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const input = "AABCBBABC";
  const windowSize = 6;
  const output: string[] = [];

  const makeTable = () => {
    const header: (string | number)[] = ["Step", "Output Tuple"];
    const rows: (string | number)[][] = [header];
    for (let k = 0; k < output.length; k++) {
      rows.push([k + 1, output[k]]);
    }
    return rows;
  };

  steps.push({
    array: input.split("").map(c => c.charCodeAt(0)),
    highlights: {},
    table: makeTable(),
    description: `LZ77: Compressing "${input}" with window size ${windowSize}.`,
  });

  let pos = 0;
  while (pos < input.length) {
    const windowStart = Math.max(0, pos - windowSize);
    const window = input.slice(windowStart, pos);
    const lookahead = input.slice(pos);

    let bestOffset = 0;
    let bestLength = 0;

    for (let i = 0; i < window.length; i++) {
      let len = 0;
      while (len < lookahead.length && i + len < window.length && window[i + len] === lookahead[len]) len++;
      if (len > bestLength) {
        bestLength = len;
        bestOffset = window.length - i;
      }
    }

    const nextChar = pos + bestLength < input.length ? input[pos + bestLength] : "";
    const tuple = `(${bestOffset},${bestLength},${nextChar || "EOF"})`;
    output.push(tuple);

    const h: Record<number, string> = {};
    for (let k = windowStart; k < pos; k++) h[k] = "computed";
    for (let k = pos; k < pos + bestLength; k++) h[k] = "match";
    if (pos + bestLength < input.length) h[pos + bestLength] = "active";

    steps.push({
      array: input.split("").map(c => c.charCodeAt(0)),
      highlights: h,
      table: makeTable(),
      description: `Pos ${pos}: ${bestLength > 0 ? `Match at offset ${bestOffset}, length ${bestLength}` : "No match"}. Output: ${tuple}`,
      codeLine: 5,
    });

    pos += bestLength + 1;
  }

  steps.push({
    array: input.split("").map(c => c.charCodeAt(0)),
    highlights: {},
    table: makeTable(),
    description: `LZ77 complete! ${input.length} chars → ${output.length} tuples: ${output.join(" ")}`,
  });

  return steps;
}

export function lzwSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const input = "ABABABA";
  const dict: Record<string, number> = {};
  let nextCode = 0;

  const uniqueChars = Array.from(new Set(input.split(""))).sort();
  for (const ch of uniqueChars) {
    dict[ch] = nextCode++;
  }

  const output: number[] = [];
  const dictEntries: string[] = [...uniqueChars];

  const makeTable = () => {
    const header: (string | number)[] = ["Code", "Entry"];
    const rows: (string | number)[][] = [header];
    for (let k = 0; k < dictEntries.length; k++) {
      rows.push([k, dictEntries[k]]);
    }
    return rows;
  };

  steps.push({
    table: makeTable(),
    highlights: {},
    description: `LZW: Compressing "${input}". Initial dictionary: ${uniqueChars.map(c => `${c}=${dict[c]}`).join(", ")}`,
  });

  let current = input[0];

  for (let i = 1; i < input.length; i++) {
    const candidate = current + input[i];

    if (dict[candidate] !== undefined) {
      current = candidate;
      steps.push({
        table: makeTable(),
        highlights: {},
        description: `"${candidate}" is in dictionary. Extend current string.`,
        codeLine: 4,
      });
    } else {
      output.push(dict[current]);
      dict[candidate] = nextCode++;
      dictEntries.push(candidate);

      steps.push({
        table: makeTable(),
        highlights: {},
        description: `"${candidate}" not in dict. Output code ${dict[current]} for "${current}". Add "${candidate}"=${nextCode - 1}.`,
        codeLine: 6,
      });

      current = input[i];
    }
  }

  output.push(dict[current]);
  steps.push({
    table: makeTable(),
    highlights: {},
    description: `End of input. Output code ${dict[current]} for "${current}". Final: [${output.join(", ")}]`,
  });

  return steps;
}
