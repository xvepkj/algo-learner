import { VisualizationStep } from "@/lib/types";

export function fibonacciSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const n = 8;
  const dp: number[] = new Array(n + 1).fill(0);
  dp[0] = 0;
  dp[1] = 1;

  // Table: header row + data row
  const makeTable = () => {
    const header = ["i", ...Array.from({ length: n + 1 }, (_, i) => i)];
    const values = ["F(i)", ...dp.map((v, i) => (i <= currentI ? v : ""))];
    return [header, values] as (string | number)[][];
  };

  let currentI = 1;

  steps.push({
    table: [
      ["i", 0, 1, 2, 3, 4, 5, 6, 7, 8],
      ["F(i)", 0, 1, "", "", "", "", "", "", ""],
    ],
    highlights: { [100 + 1]: "computed", [100 + 2]: "computed" },
    description: "Fibonacci DP: Base cases F(0)=0, F(1)=1.",
  });

  for (let i = 2; i <= n; i++) {
    currentI = i;
    dp[i] = dp[i - 1] + dp[i - 2];

    const h: Record<number, string> = {};
    // Highlight the two cells being used
    h[100 + i - 1 + 1] = "computed"; // F(i-1)
    h[100 + i - 2 + 1] = "computed"; // F(i-2)
    h[100 + i + 1] = "active"; // current cell

    steps.push({
      table: makeTable(),
      highlights: h,
      description: `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`,
      codeLine: 5,
    });
  }

  const finalH: Record<number, string> = {};
  finalH[100 + n + 1] = "result";
  steps.push({
    table: makeTable(),
    highlights: finalH,
    description: `Fibonacci DP complete! F(${n}) = ${dp[n]}`,
  });

  return steps;
}

export function knapsackSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const weights = [2, 3, 4, 5];
  const values = [3, 4, 5, 6];
  const capacity = 8;
  const n = weights.length;

  // DP table: (n+1) x (capacity+1)
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));

  const makeTable = () => {
    const header: (string | number)[] = ["Item\\W", ...Array.from({ length: capacity + 1 }, (_, j) => j)];
    const rows: (string | number)[][] = [header];
    for (let i = 0; i <= n; i++) {
      const row: (string | number)[] = [
        i === 0 ? "0" : `${i} (w=${weights[i - 1]},v=${values[i - 1]})`,
        ...dp[i],
      ];
      rows.push(row);
    }
    return rows;
  };

  steps.push({
    table: makeTable(),
    highlights: {},
    description: `0/1 Knapsack: ${n} items, capacity=${capacity}. Items: ${weights.map((w, i) => `(w=${w},v=${values[i]})`).join(", ")}`,
  });

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= capacity; w++) {
      const h: Record<number, string> = {};
      h[(i + 1) * 100 + (w + 1)] = "active";

      if (weights[i - 1] <= w) {
        const include = values[i - 1] + dp[i - 1][w - weights[i - 1]];
        const exclude = dp[i - 1][w];
        dp[i][w] = Math.max(include, exclude);

        // Highlight the cells used
        h[i * 100 + (w + 1)] = "computed"; // dp[i-1][w]
        h[i * 100 + (w - weights[i - 1] + 1)] = "computed"; // dp[i-1][w-weight]

        steps.push({
          table: makeTable(),
          highlights: h,
          description: `Item ${i}: max(exclude=${exclude}, include=${values[i - 1]}+dp[${i - 1}][${w - weights[i - 1]}]=${include}) = ${dp[i][w]}`,
          codeLine: 6,
        });
      } else {
        dp[i][w] = dp[i - 1][w];
        h[i * 100 + (w + 1)] = "computed";
        steps.push({
          table: makeTable(),
          highlights: h,
          description: `Item ${i} too heavy (w=${weights[i - 1]} > ${w}). dp[${i}][${w}] = dp[${i - 1}][${w}] = ${dp[i][w]}`,
          codeLine: 8,
        });
      }
    }
  }

  const finalH: Record<number, string> = {};
  finalH[(n + 1) * 100 + (capacity + 1)] = "result";
  steps.push({
    table: makeTable(),
    highlights: finalH,
    description: `Knapsack complete! Maximum value = ${dp[n][capacity]}`,
  });

  return steps;
}

export function lcsSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const X = "ABCBDAB", Y = "BDCAB";
  const m = X.length, n = Y.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  const makeTable = () => {
    const header: (string | number)[] = ["LCS", "", ...Y.split("")];
    const rows: (string | number)[][] = [header];
    rows.push(["", ...dp[0]]);
    for (let i = 1; i <= m; i++) rows.push([X[i - 1], ...dp[i]]);
    return rows;
  };

  steps.push({ table: makeTable(), highlights: {}, description: `LCS of "${X}" and "${Y}".` });

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const h: Record<number, string> = {};
      h[(i + 1) * 100 + (j + 1)] = "active";
      if (X[i - 1] === Y[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        h[i * 100 + j] = "computed";
        steps.push({ table: makeTable(), highlights: h, description: `'${X[i - 1]}'='${Y[j - 1]}': dp[${i}][${j}]=${dp[i][j]}`, codeLine: 5 });
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        steps.push({ table: makeTable(), highlights: h, description: `'${X[i - 1]}'≠'${Y[j - 1]}': dp[${i}][${j}]=max(${dp[i - 1][j]},${dp[i][j - 1]})=${dp[i][j]}`, codeLine: 7 });
      }
    }
  }

  const finalH: Record<number, string> = {};
  finalH[(m + 1) * 100 + (n + 1)] = "result";
  steps.push({ table: makeTable(), highlights: finalH, description: `LCS complete! Length = ${dp[m][n]}` });
  return steps;
}

export function editDistanceSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const A = "kitten", B = "sitting";
  const m = A.length, n = B.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));

  const makeTable = () => {
    const header: (string | number)[] = ["Edit", "", ...B.split("")];
    const rows: (string | number)[][] = [header];
    rows.push(["", ...dp[0]]);
    for (let i = 1; i <= m; i++) rows.push([A[i - 1], ...dp[i]]);
    return rows;
  };

  steps.push({ table: makeTable(), highlights: {}, description: `Edit Distance: "${A}" → "${B}".` });

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const h: Record<number, string> = {};
      h[(i + 1) * 100 + (j + 1)] = "active";
      if (A[i - 1] === B[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        steps.push({ table: makeTable(), highlights: h, description: `'${A[i - 1]}'='${B[j - 1]}': no edit. dp[${i}][${j}]=${dp[i][j]}`, codeLine: 5 });
      } else {
        const del = dp[i - 1][j] + 1, ins = dp[i][j - 1] + 1, sub = dp[i - 1][j - 1] + 1;
        dp[i][j] = Math.min(del, ins, sub);
        const op = dp[i][j] === sub ? "sub" : dp[i][j] === del ? "del" : "ins";
        steps.push({ table: makeTable(), highlights: h, description: `'${A[i - 1]}'≠'${B[j - 1]}': min(del=${del},ins=${ins},sub=${sub})=${dp[i][j]} (${op})`, codeLine: 8 });
      }
    }
  }

  const finalH: Record<number, string> = {};
  finalH[(m + 1) * 100 + (n + 1)] = "result";
  steps.push({ table: makeTable(), highlights: finalH, description: `Edit Distance = ${dp[m][n]}` });
  return steps;
}

export function coinChangeSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const coins = [1, 3, 4];
  const amount = 6;
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  const makeTable = () => {
    const header: (string | number)[] = ["Amount", ...Array.from({ length: amount + 1 }, (_, i) => i)];
    const values: (string | number)[] = ["Min coins", ...dp.map((v: number) => v === Infinity ? "∞" : v)];
    return [header, values];
  };

  steps.push({ table: makeTable(), highlights: {}, description: `Coin Change: coins=[${coins.join(",")}], amount=${amount}.` });

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
        const h: Record<number, string> = {};
        h[100 + i + 1] = "active";
        h[100 + (i - coin) + 1] = "computed";
        steps.push({ table: makeTable(), highlights: h, description: `Amount ${i}: coin ${coin}, dp[${i}]=${dp[i]}`, codeLine: 4 });
      }
    }
  }

  const finalH: Record<number, string> = {};
  finalH[100 + amount + 1] = "result";
  steps.push({ table: makeTable(), highlights: finalH, description: `Coin Change complete! Min coins for ${amount} = ${dp[amount]}` });
  return steps;
}
