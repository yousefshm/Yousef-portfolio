import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bubbleSortSteps } from '../src/lib/algorithms/bubbleSort.ts';
import { code } from './files.ts';


test('lesson input gives the result stated in the lesson file', () => {
  const last = bubbleSortSteps([5, 1, 4, 2, 8]).at(-1)!;
  assert.deepEqual(last.array, [1, 2, 4, 5, 8]);
  assert.equal(last.comparisons, 9);
  assert.equal(last.swaps, 4);
});

test('highlighted lines point at the matching Python code', () => {
  {
    const lines = code('algorithms/bubble-sort', 'bubble_sort.py').split('\n');
    const expected = {
      start: 'arr = list', pass: 'swapped = False', compare: 'if arr[i]', swap: 'arr[i], arr[i + 1] =',
      mark: 'swapped = True', check: 'if not swapped', stop: 'break', done: 'return arr',
    };
    for (const step of bubbleSortSteps([5, 1, 4, 2, 8])) {
      assert.ok(lines[step.line - 1].includes(expected[step.action]), `${step.action} line ${step.line}`);
    }
  }
});

test('handles empty and single-item lists', () => {
  assert.deepEqual(bubbleSortSteps([]).at(-1)!.array, []);
  assert.deepEqual(bubbleSortSteps([3]).at(-1)!.array, [3]);
});
