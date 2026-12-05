/** The four functions of big_o.py, counting their steps the same way. */
export function firstItem(items: number[]) {
  return { value: items[0], steps: 1 };
}

export function binarySearch(sorted: number[], target: number) {
  let steps = 0;
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    steps++;
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] === target) return { found: true, steps };
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return { found: false, steps };
}

export function linearSearch(items: number[], target: number) {
  let steps = 0;
  for (const item of items) {
    steps++;
    if (item === target) return { found: true, steps };
  }
  return { found: false, steps };
}

export function hasDuplicate(items: number[]) {
  let steps = 0;
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      steps++;
      if (items[i] === items[j]) return { found: true, steps };
    }
  }
  return { found: false, steps };
}

export const GROWTH_FUNCTIONS = ['first_item', 'binary_search', 'linear_search', 'has_duplicate'] as const;
export const GROWTH_CLASSES = ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'] as const;

/** Worst-case steps for n: items = list(range(n)), the target n is missing, no duplicates. */
export function worstCaseSteps(n: number): number[] {
  const items = Array.from({ length: n }, (_, i) => i);
  return [firstItem(items).steps, binarySearch(items, n).steps, linearSearch(items, n).steps, hasDuplicate(items).steps];
}

export interface SearchState {
  /** index checked in this step, or null when the search has finished */
  checking: number | null;
  /** binary search: the part still being searched; linear search: everything not passed yet */
  low: number;
  high: number;
  steps: number;
  found: boolean;
  /** 1-based line in big_o.py */
  line: number;
}

export interface RaceStep {
  action: 'start' | 'step';
  binary: SearchState;
  linear: SearchState;
}

/**
 * Both searches take one step at a time, side by side, on the same sorted list.
 * A search that has found the target stays on its return line.
 */
export function searchRaceSteps(items: number[], target: number, code: string): RaceStep[] {
  const lines = code.split('\n');
  const lineAfter = (start: string, text: string) => {
    const from = lines.findIndex((line) => line.includes(start));
    return lines.findIndex((line, i) => i > from && line.includes(text)) + 1;
  };
  const binaryCheck = lineAfter('def binary_search', 'if sorted_items[mid] == target');
  const binaryFound = lineAfter('def binary_search', 'return True, steps');
  const linearCheck = lineAfter('def linear_search', 'if item == target');
  const linearFound = lineAfter('def linear_search', 'return True, steps');

  const binary: SearchState = { checking: null, low: 0, high: items.length - 1, steps: 0, found: false, line: lineAfter('def binary_search', 'steps = 0') };
  const linear: SearchState = { checking: null, low: 0, high: items.length - 1, steps: 0, found: false, line: lineAfter('def linear_search', 'steps = 0') };
  const steps: RaceStep[] = [];
  const record = (action: RaceStep['action']) => steps.push({ action, binary: { ...binary }, linear: { ...linear } });
  record('start');

  // a search that runs out of items without finding the target is not part of this lesson's input
  if (!items.includes(target)) throw new Error('The race target must be in the list');
  let nextLinear = 0;
  while (!binary.found || !linear.found) {
    if (!binary.found) {
      // apply the previous comparison's outcome, then look at the new middle
      const mid = Math.floor((binary.low + binary.high) / 2);
      binary.steps++;
      binary.checking = mid;
      binary.found = items[mid] === target;
      binary.line = binary.found ? binaryFound : binaryCheck;
    }
    if (!linear.found) {
      linear.steps++;
      linear.checking = nextLinear;
      linear.low = nextLinear;
      linear.found = items[nextLinear] === target;
      linear.line = linear.found ? linearFound : linearCheck;
      nextLinear++;
    }
    record('step');
    if (!binary.found && binary.checking !== null) {
      if (items[binary.checking] < target) binary.low = binary.checking + 1;
      else binary.high = binary.checking - 1;
    }
  }
  return steps;
}
