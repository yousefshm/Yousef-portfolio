import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dijkstraSteps, undirected } from '../src/lib/algorithms/dijkstra.ts';
import { parseEdges, parseFullLesson } from '../src/lib/parse.ts';

const source = readFileSync(new URL('../content/02-dijkstra.md', import.meta.url), 'utf8');
const steps = dijkstraSteps(undirected(parseEdges(source)), 'A', 'E');

test('graph from the lesson file gives the stated distances and path', () => {
  assert.equal(parseEdges(source).length, 7);
  const last = steps.at(-1)!;
  assert.deepEqual(last.dist, { A: 0, B: 3, C: 2, D: 8, E: 11 });
  assert.deepEqual(last.path, ['A', 'C', 'B', 'D', 'E']);
  assert.equal(last.finished.length, 5);
});

test('highlighted lines point at the matching Python code', () => {
  const expected = {
    start: 'queue = [(0, start)]', pop: 'heappop', stale: 'continue', check: 'if new_d <',
    update: 'dist[neighbor] = new_d', push: 'heappush', done: 'return dist, prev',
  };
  for (const lang of ['ar', 'en'] as const) {
    const lines = parseFullLesson(source, lang).code.split('\n');
    for (const step of steps) assert.ok(lines[step.line - 1].includes(expected[step.action]), step.action);
  }
  assert.ok(steps.some((s) => s.action === 'stale'));
});
