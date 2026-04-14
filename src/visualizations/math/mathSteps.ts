import { VisualizationStep } from "@/lib/types";

export function euclideanGcdSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  let a = 252, b = 105;

  const history: (string | number)[][] = [["Step", "a", "b", "a mod b"]];

  steps.push({ table: [...history], highlights: {}, description: `Euclidean GCD: Computing GCD(${a}, ${b}).` });

  let step = 1;
  while (b !== 0) {
    const mod = a % b;
    history.push([step, a, b, mod]);
    steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Step ${step}: ${a} mod ${b} = ${mod}`, codeLine: 3 });
    a = b;
    b = mod;
    step++;
  }

  steps.push({ table: history.map(r => [...r]), highlights: {}, description: `GCD found! Result = ${a}` });
  return steps;
}

export function sieveSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const limit = 30;
  const isPrime = new Array(limit + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;
  const nums = Array.from({ length: limit - 1 }, (_, i) => i + 2);

  steps.push({ array: [...nums], highlights: {}, description: `Sieve of Eratosthenes: Finding primes up to ${limit}.` });

  for (let p = 2; p * p <= limit; p++) {
    if (!isPrime[p]) continue;

    const h: Record<number, string> = {};
    for (let k = 0; k < nums.length; k++) {
      if (isPrime[nums[k]] && nums[k] <= p) h[k] = "sorted";
    }
    h[p - 2] = "active";
    steps.push({ array: [...nums], highlights: h, description: `Processing prime ${p}: marking multiples.`, codeLine: 3 });

    for (let m = p * p; m <= limit; m += p) {
      isPrime[m] = false;
      const mh: Record<number, string> = {};
      for (let k = 0; k < nums.length; k++) {
        if (!isPrime[nums[k]]) mh[k] = "comparing";
        else if (nums[k] <= p) mh[k] = "sorted";
      }
      mh[m - 2] = "swapping";
      steps.push({ array: [...nums], highlights: mh, description: `Marked ${m} as composite (${p}×${m / p}).`, codeLine: 5 });
    }
  }

  const finalH: Record<number, string> = {};
  for (let k = 0; k < nums.length; k++) finalH[k] = isPrime[nums[k]] ? "sorted" : "comparing";
  const primes = nums.filter(n => isPrime[n]);
  steps.push({ array: [...nums], highlights: finalH, description: `Sieve complete! Primes: [${primes.join(", ")}]` });
  return steps;
}

export function fastExponentiationSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  let base = 3, exp = 13;
  const origBase = base, origExp = exp;
  let result = 1;
  const history: (string | number)[][] = [["Step", "exp (bin)", "result", "base", "Operation"]];

  steps.push({ table: [...history], highlights: {}, description: `Fast Exponentiation: ${origBase}^${origExp}. Binary: ${origExp.toString(2)}` });

  let stepNum = 1;
  while (exp > 0) {
    const isOdd = exp % 2 === 1;
    if (isOdd) result *= base;
    const op = isOdd ? `result×base = ${result}` : "square base only";
    history.push([stepNum, exp.toString(2), result, base, op]);
    steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Step ${stepNum}: exp=${exp} (${exp.toString(2)}), ${isOdd ? "odd→multiply" : "even→skip"}. result=${result}`, codeLine: isOdd ? 3 : 5 });
    base *= base;
    exp = Math.floor(exp / 2);
    stepNum++;
  }

  steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Complete! ${origBase}^${origExp} = ${result}` });
  return steps;
}

export function newtonsMethodSteps(): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const target = 10;
  let x = 5;
  const history: (string | number)[][] = [["Iter", "x_n", "f(x)=x²-10", "f'(x)=2x", "x_{n+1}"]];

  steps.push({ table: [...history], highlights: {}, description: `Newton's Method: Finding √${target}. f(x)=x²-${target}. x₀=${x}.` });

  for (let i = 0; i < 6; i++) {
    const fx = x * x - target;
    const fpx = 2 * x;
    const xNew = x - fx / fpx;
    history.push([i, +x.toFixed(10), +fx.toFixed(10), +fpx.toFixed(10), +xNew.toFixed(10)]);
    steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Iter ${i}: x=${x.toFixed(6)}, f(x)=${fx.toFixed(6)}, x_new=${xNew.toFixed(6)}`, codeLine: 4 });
    x = xNew;
    if (Math.abs(fx) < 1e-10) break;
  }

  steps.push({ table: history.map(r => [...r]), highlights: {}, description: `Converged! √${target} ≈ ${x.toFixed(10)}` });
  return steps;
}
