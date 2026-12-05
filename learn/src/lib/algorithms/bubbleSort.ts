export type Action = 'start' | 'pass' | 'compare' | 'swap' | 'mark' | 'check' | 'stop' | 'done';

export interface SortStep {
  action: Action;
  /** 1-based line in the lesson's Python code */
  line: number;
  array: number[];
  /** indexes being compared or swapped */
  active: number[];
  /** items from this index onwards are in their final place */
  sortedFrom: number;
  comparisons: number;
  swaps: number;
}

/** Mirrors the Python code in content/01-bubble-sort.md line by line. */
export function bubbleSortSteps(items: number[]): SortStep[] {
  const arr = [...items];
  const steps: SortStep[] = [];
  let sortedFrom = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const record = (action: Action, line: number, active: number[] = []) =>
    steps.push({ action, line, array: [...arr], active, sortedFrom, comparisons, swaps });

  record('start', 2);
  for (let end = arr.length - 1; end > 0; end--) {
    let swapped = false;
    record('pass', 4);
    for (let i = 0; i < end; i++) {
      comparisons++;
      record('compare', 6, [i, i + 1]);
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swaps++;
        record('swap', 7, [i, i + 1]);
        swapped = true;
        record('mark', 8, [i, i + 1]);
      }
    }
    sortedFrom = end;
    record('check', 9);
    if (!swapped) {
      sortedFrom = 0;
      record('stop', 10);
      break;
    }
  }
  sortedFrom = 0;
  record('done', 11);
  return steps;
}
