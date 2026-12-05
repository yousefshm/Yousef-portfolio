import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { etlSteps, readRaw } from '../src/lib/algorithms/etl.ts';
import { parseFullLesson } from '../src/lib/parse.ts';

const source = readFileSync(new URL('../content/03-etl.md', import.meta.url), 'utf8');
const { code } = parseFullLesson(source, 'en');
const steps = etlSteps(code);

test('five raw rows give the result stated in the lesson file', () => {
  assert.equal(readRaw(code).length, 5);
  const last = steps.at(-1)!;
  assert.deepEqual(last.table, [[1, 'Riyadh', 120.5], [2, 'Jeddah', 80]]);
  assert.equal(last.merged, 1);
  assert.deepEqual(last.rejected.map((r) => r.reason), ['invalid amount', 'missing city']);
});

test('running load twice still leaves two rows', () => {
  assert.equal(steps.at(-1)!.runs, 2);
  for (const step of steps.filter((s) => s.action === 'reload')) assert.equal(step.table.length, 2);
});

test('every step points at a real line of code', () => {
  const total = code.split('\n').length;
  for (const step of steps) assert.ok(step.line >= 1 && step.line <= total, step.action);
});

test('both languages have the when-to-use and comparison text', () => {
  for (const lang of ['ar', 'en'] as const) {
    const lesson = parseFullLesson(source, lang);
    assert.ok(lesson.when && lesson.compare);
  }
});
