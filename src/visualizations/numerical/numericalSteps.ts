import { VisualizationStep } from "@/lib/types";

export function gaussianEliminationSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const M = [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]];

  const makeTable = () => {
    const header: (string | number)[] = ["", "x", "y", "z", "="];
    const rows: (string | number)[][] = [header];
    for (let i = 0; i < 3; i++) rows.push([`R${i}`, ...M[i].map(v => +v.toFixed(2))]);
    return rows;
  };

  steps.push({ table: makeTable(), highlights: {}, description: "Gaussian Elimination: 2x+y-z=8, -3x-y+2z=-11, -2x+y+2z=-3" });

  for (let col = 0; col < 3; col++) {
    const h: Record<number, string> = {};
    h[(col + 1) * 100 + (col + 1)] = "active";
    steps.push({ table: makeTable(), highlights: h, description: `Pivot: M[${col}][${col}] = ${M[col][col].toFixed(2)}`, codeLine: 3 });

    for (let row = col + 1; row < 3; row++) {
      const factor = M[row][col] / M[col][col];
      for (let j = col; j < 4; j++) M[row][j] -= factor * M[col][j];
      const rh: Record<number, string> = {};
      rh[(row + 1) * 100 + (col + 1)] = "computed";
      steps.push({ table: makeTable(), highlights: rh, description: `R${row} -= (${factor.toFixed(2)})·R${col}`, codeLine: 6 });
    }
  }

  steps.push({ table: makeTable(), highlights: {}, description: "Upper triangular form. Back substitution:" });

  const x = [0, 0, 0];
  for (let i = 2; i >= 0; i--) {
    x[i] = M[i][3];
    for (let j = i + 1; j < 3; j++) x[i] -= M[i][j] * x[j];
    x[i] /= M[i][i];
    steps.push({ table: makeTable(), highlights: {}, description: `${["x", "y", "z"][i]} = ${x[i].toFixed(0)}`, codeLine: 10 });
  }

  steps.push({ table: makeTable(), highlights: {}, description: `Solution: x=${x[0].toFixed(0)}, y=${x[1].toFixed(0)}, z=${x[2].toFixed(0)}` });
  return steps;
}

export function bisectionSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const f = (x: number) => x * x * x - x - 2;
  let a = 1, b = 2;
  const history: (string | number)[][] = [["Iter", "a", "b", "mid", "f(mid)", "Width"]];

  steps.push({ table: [...history], highlights: {}, description: `Bisection: f(x)=x³-x-2 in [${a},${b}]. f(1)=${f(1).toFixed(3)}, f(2)=${f(2).toFixed(3)}.` });

  for (let iter = 1; iter <= 10; iter++) {
    const mid = (a + b) / 2;
    const fmid = f(mid);
    history.push([iter, +a.toFixed(4), +b.toFixed(4), +mid.toFixed(4), +fmid.toFixed(4), +((b - a).toFixed(4))]);
    steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Iter ${iter}: mid=${mid.toFixed(4)}, f(mid)=${fmid.toFixed(4)}`, codeLine: 4 });

    if (Math.abs(fmid) < 0.01 || (b - a) / 2 < 0.01) {
      steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Converged! Root ≈ ${mid.toFixed(6)}` });
      break;
    }
    if (f(a) * fmid < 0) b = mid; else a = mid;
  }

  return steps;
}
