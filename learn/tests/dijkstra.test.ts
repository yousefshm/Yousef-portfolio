import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dijkstraSteps, undirected } from '../src/lib/algorithms/dijkstra.ts';
import { parseEdges } from '../src/lib/parse.ts';
import { code, read } from './files.ts';

const source = read('algorithms/dijkstra/visualization.md');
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
  {
    const lines = code('algorithms/dijkstra', 'dijkstra.py').split('\n');
    for (const step of steps) assert.ok(lines[step.line - 1].includes(expected[step.action]), step.action);
  }
  assert.ok(steps.some((s) => s.action === 'stale'));
});
