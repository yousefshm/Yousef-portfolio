import { test } from 'node:test';
import assert from 'node:assert/strict';
import { etlSteps, readRaw } from '../src/lib/algorithms/etl.ts';
import { parseLessonText } from '../src/lib/parse.ts';
import { code as readCode, read } from './files.ts';

const code = readCode('data-engineering/etl', 'etl.py');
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
    const lesson = parseLessonText(read(`data-engineering/etl/${lang}.md`), lang);
    assert.ok(lesson.when && lesson.extras.length === 1);
  }
});
