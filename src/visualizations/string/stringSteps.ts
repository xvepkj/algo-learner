import { VisualizationStep } from "@/lib/types";

const textStr = "ABABDABACDABABCABAB";
const patternStr = "ABABCABAB";

function encodeState(
  text: string,
  pattern: string,
  offset: number,
  textHighlights: Record<number, string>,
  patternHighlights: Record<number, string>,
  failureTable?: (string | number)[][],
  description?: string,
  codeLine?: number
): VisualizationStep {
  const array = [
    text.length,
    pattern.length,
    offset,
    ...text.split("").map((c) => c.charCodeAt(0)),
    ...pattern.split("").map((c) => c.charCodeAt(0)),
  ];

  const highlights: Record<number, string> = {};
  for (const [k, v] of Object.entries(textHighlights)) {
    highlights[parseInt(k)] = v;
  }
  for (const [k, v] of Object.entries(patternHighlights)) {
    highlights[1000 + parseInt(k)] = v;
  }

  return {
    array,
    highlights,
    table: failureTable,
    description: description || "",
    codeLine,
  };
}

export function kmpSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const text = textStr;
  const pattern = patternStr;
  const n = text.length;
  const m = pattern.length;

  // Step 1: Build failure function
  const failure: number[] = new Array(m).fill(0);

  steps.push(
    encodeState(text, pattern, 0, {}, {}, undefined,
      `KMP: Search for "${pattern}" in "${text}". First, build the failure function.`)
  );

  // Compute failure function
  let k = 0;
  for (let i = 1; i < m; i++) {
    while (k > 0 && pattern[k] !== pattern[i]) {
      k = failure[k - 1];
    }
    if (pattern[k] === pattern[i]) {
      k++;
    }
    failure[i] = k;
  }

  const failureTable: (string | number)[][] = [
    ["i", ...Array.from({ length: m }, (_, i) => i)],
    ["Pat", ...pattern.split("")],
    ["F(i)", ...failure],
  ];

  steps.push(
    encodeState(text, pattern, 0, {}, {}, failureTable,
      `Failure function computed: [${failure.join(", ")}]. Now search.`)
  );

  // Step 2: KMP search
  let j = 0;
  for (let i = 0; i < n; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = failure[j - 1];

      steps.push(
        encodeState(text, pattern, i - j, {}, {},
          failureTable,
          `Mismatch! Use failure function: shift pattern. j = F(${j}) = ${failure[j] !== undefined ? failure[j] : 0}`,
          8)
      );
    }

    const textH: Record<number, string> = {};
    const patH: Record<number, string> = {};
    textH[i] = text[i] === pattern[j] ? "comparing" : "mismatch";
    patH[j] = text[i] === pattern[j] ? "comparing" : "mismatch";

    if (text[i] === pattern[j]) {
      // Highlight all matched so far
      for (let k = 0; k <= j; k++) {
        textH[i - j + k] = "match";
        patH[k] = "match";
      }

      steps.push(
        encodeState(text, pattern, i - j, textH, patH,
          failureTable,
          `Match! text[${i}]='${text[i]}' = pattern[${j}]='${pattern[j]}'. Matched ${j + 1}/${m}`,
          5)
      );

      j++;

      if (j === m) {
        const matchH: Record<number, string> = {};
        const matchPH: Record<number, string> = {};
        for (let k = 0; k < m; k++) {
          matchH[i - m + 1 + k] = "matched";
          matchPH[k] = "matched";
        }

        steps.push(
          encodeState(text, pattern, i - m + 1, matchH, matchPH,
            failureTable,
            `Pattern found at index ${i - m + 1}!`,
            10)
        );

        j = failure[j - 1];
      }
    } else {
      steps.push(
        encodeState(text, pattern, i - j, textH, patH,
          failureTable,
          `Mismatch: text[${i}]='${text[i]}' ≠ pattern[${j}]='${pattern[j]}'`,
          7)
      );
    }
  }

  steps.push(
    encodeState(text, pattern, 0, {}, {}, failureTable,
      "KMP search complete!")
  );

  return steps;
}
