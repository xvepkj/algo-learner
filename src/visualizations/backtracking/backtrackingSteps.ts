import { VisualizationStep } from "@/lib/types";

export function nQueensSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const N = 4;
  const board: string[][] = Array.from({ length: N }, () => new Array(N).fill("."));

  const makeTable = () => {
    const header: (string | number)[] = ["", ...Array.from({ length: N }, (_, i) => i)];
    const rows: (string | number)[][] = [header];
    for (let i = 0; i < N; i++) {
      rows.push([`Row ${i}`, ...board[i]]);
    }
    return rows;
  };

  steps.push({
    table: makeTable(),
    highlights: {},
    description: `${N}-Queens: Place ${N} queens on a ${N}×${N} board so none attack each other.`,
  });

  function isSafe(row: number, col: number): boolean {
    for (let i = 0; i < row; i++) {
      if (board[i][col] === "Q") return false;
      if (col - (row - i) >= 0 && board[i][col - (row - i)] === "Q") return false;
      if (col + (row - i) < N && board[i][col + (row - i)] === "Q") return false;
    }
    return true;
  }

  function solve(row: number): boolean {
    if (row === N) return true;

    for (let col = 0; col < N; col++) {
      const h: Record<number, string> = {};
      h[(row + 1) * 100 + (col + 1)] = "active";
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++)
          if (board[i][j] === "Q") h[(i + 1) * 100 + (j + 1)] = "placed";

      if (isSafe(row, col)) {
        board[row][col] = "Q";
        for (let i = 0; i < N; i++)
          for (let j = 0; j < N; j++)
            if (board[i][j] === "Q") h[(i + 1) * 100 + (j + 1)] = "placed";

        steps.push({
          table: makeTable(),
          highlights: h,
          description: `Row ${row}: Placed queen at column ${col}. Safe!`,
          codeLine: 5,
        });

        if (solve(row + 1)) return true;

        board[row][col] = ".";
        const bh: Record<number, string> = {};
        bh[(row + 1) * 100 + (col + 1)] = "backtrack";
        for (let i = 0; i < N; i++)
          for (let j = 0; j < N; j++)
            if (board[i][j] === "Q") bh[(i + 1) * 100 + (j + 1)] = "placed";

        steps.push({
          table: makeTable(),
          highlights: bh,
          description: `Backtrack: Removing queen from row ${row}, col ${col}.`,
          codeLine: 8,
        });
      } else {
        h[(row + 1) * 100 + (col + 1)] = "conflict";
        steps.push({
          table: makeTable(),
          highlights: h,
          description: `Row ${row}, col ${col}: Conflict! Try next column.`,
          codeLine: 4,
        });
      }
    }
    return false;
  }

  solve(0);

  const finalH: Record<number, string> = {};
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++)
      if (board[i][j] === "Q") finalH[(i + 1) * 100 + (j + 1)] = "placed";

  steps.push({
    table: makeTable(),
    highlights: finalH,
    description: `${N}-Queens solved!`,
  });

  return steps;
}

export function sudokuSolverSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const board = [
    [0, 0, 3, 0],
    [3, 0, 0, 2],
    [0, 3, 0, 0],
    [0, 0, 2, 0],
  ];
  const given = board.map(row => [...row]);

  const makeTable = () => {
    const header: (string | number)[] = ["", "C0", "C1", "C2", "C3"];
    const rows: (string | number)[][] = [header];
    for (let i = 0; i < 4; i++) {
      rows.push([`R${i}`, ...board[i].map(v => v === 0 ? "." : v)]);
    }
    return rows;
  };

  const getHighlights = () => {
    const h: Record<number, string> = {};
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        if (given[i][j] !== 0) h[(i + 1) * 100 + (j + 1)] = "given";
    return h;
  };

  steps.push({
    table: makeTable(),
    highlights: getHighlights(),
    description: "4×4 Sudoku: Fill with 1-4, no repeats in rows, columns, or 2×2 boxes.",
  });

  function isValid(row: number, col: number, num: number): boolean {
    for (let j = 0; j < 4; j++) if (board[row][j] === num) return false;
    for (let i = 0; i < 4; i++) if (board[i][col] === num) return false;
    const br = Math.floor(row / 2) * 2;
    const bc = Math.floor(col / 2) * 2;
    for (let i = br; i < br + 2; i++)
      for (let j = bc; j < bc + 2; j++)
        if (board[i][j] === num) return false;
    return true;
  }

  function solve(): boolean {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (board[i][j] === 0) {
          for (let num = 1; num <= 4; num++) {
            const h = getHighlights();
            h[(i + 1) * 100 + (j + 1)] = "active";

            if (isValid(i, j, num)) {
              board[i][j] = num;
              h[(i + 1) * 100 + (j + 1)] = "placed";
              steps.push({ table: makeTable(), highlights: h, description: `Try ${num} at (${i},${j}): Valid!`, codeLine: 5 });
              if (solve()) return true;
              board[i][j] = 0;
              const bh = getHighlights();
              bh[(i + 1) * 100 + (j + 1)] = "backtrack";
              steps.push({ table: makeTable(), highlights: bh, description: `Backtrack: Remove ${num} from (${i},${j}).`, codeLine: 8 });
            } else {
              h[(i + 1) * 100 + (j + 1)] = "conflict";
              steps.push({ table: makeTable(), highlights: h, description: `Try ${num} at (${i},${j}): Conflict!`, codeLine: 4 });
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  solve();

  const finalH = getHighlights();
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      if (given[i][j] === 0) finalH[(i + 1) * 100 + (j + 1)] = "placed";
  steps.push({ table: makeTable(), highlights: finalH, description: "Sudoku solved!" });

  return steps;
}
