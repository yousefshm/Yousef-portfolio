import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchRaceSteps, worstCaseSteps } from '../src/lib/algorithms/bigO.ts';
import { code, read } from './files.ts';

const folder = 'algorithms/big-o';
const source = code(folder, 'big_o.py');

test('growth steps match the table in visualization.md', () => {
  const rows = read(`${folder}/visualization.md`)
    .split('\n')
    .filter((line) => /^\| \d/.test(line))
    .map((line) => line.split('|').slice(1, -1).map((cell) => Number(cell.trim())));
  assert.equal(rows.length, 3);
  for (const [n, ...expected] of rows) assert.deepEqual(worstCaseSteps(n), expected, `n = ${n}`);
});

test('the search race gives the step counts stated in visualization.md', () => {
  const items = Array.from({ length: 16 }, (_, i) => i + 1);
  const steps = searchRaceSteps(items, 13, source);
  const last = steps.at(-1)!;
  assert.equal(last.binary.steps, 4);
  assert.equal(last.linear.steps, 13);
  assert.ok(last.binary.found && last.linear.found);
  assert.equal(items[last.binary.checking!], 13);
  assert.equal(steps.length, 1 + 13);
});

test('binary search always checks inside the part still being searched', () => {
  const items = Array.from({ length: 16 }, (_, i) => i + 1);
  for (const { binary } of searchRaceSteps(items, 13, source).slice(1)) {
    assert.ok(binary.low <= binary.checking! && binary.checking! <= binary.high);
  }
});

test('highlighted lines point at the matching Python code', () => {
  const lines = source.split('\n');
  const items = Array.from({ length: 16 }, (_, i) => i + 1);
  for (const { action, binary, linear } of searchRaceSteps(items, 13, source)) {
    if (action === 'start') continue;
    assert.match(lines[binary.line - 1], binary.found ? /return True, steps/ : /if sorted_items\[mid\] == target/);
    assert.match(lines[linear.line - 1], linear.found ? /return True, steps/ : /if item == target/);
    assert.ok(binary.line < linear.line, 'binary_search comes before linear_search in the file');
  }
});
