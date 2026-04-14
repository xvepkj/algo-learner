import { VisualizationStep } from "@/lib/types";

export function dftSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const x = [1, 2, 3, 4];
  const N = x.length;

  steps.push({ array: [...x], highlights: {}, description: `DFT: Computing frequency components of [${x.join(", ")}] (N=${N}).` });

  const history: (string | number)[][] = [["k", "Re(X[k])", "Im(X[k])", "|X[k]|"]];

  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    for (let n = 0; n < N; n++) {
      const angle = -2 * Math.PI * k * n / N;
      re += x[n] * Math.cos(angle);
      im += x[n] * Math.sin(angle);
      steps.push({ array: [...x], highlights: { [n]: "active" }, description: `X[${k}]: n=${n}, partial Re=${re.toFixed(2)}, Im=${im.toFixed(2)}`, codeLine: 4 });
    }
    const mag = Math.sqrt(re * re + im * im);
    history.push([k, +re.toFixed(2), +im.toFixed(2), +mag.toFixed(2)]);
    steps.push({ table: history.map(r => [...r]), highlights: {}, description: `X[${k}] = ${re.toFixed(2)} ${im >= 0 ? "+" : ""}${im.toFixed(2)}i, magnitude=${mag.toFixed(2)}` });
  }

  steps.push({ table: history.map(r => [...r]), highlights: {}, description: `DFT complete!` });
  return steps;
}

export function convolutionSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const signal = [1, 2, 3, 4, 5];
  const kernel = [1, 0, -1];
  const outLen = signal.length + kernel.length - 1;
  const output = new Array(outLen).fill(0);

  steps.push({ array: [...signal], highlights: {}, description: `Convolution: [${signal.join(",")}] * [${kernel.join(",")}]. Output length: ${outLen}.` });

  for (let i = 0; i < signal.length; i++) {
    for (let j = 0; j < kernel.length; j++) {
      output[i + j] += signal[i] * kernel[j];
      steps.push({ array: [...signal], highlights: { [i]: "active" }, description: `signal[${i}]×kernel[${j}] = ${signal[i]}×${kernel[j]} = ${signal[i] * kernel[j]}. output[${i + j}]=${output[i + j]}`, codeLine: 4 });
    }
  }

  steps.push({ array: [...output], highlights: {}, description: `Convolution complete! Output: [${output.join(", ")}]` });
  return steps;
}
