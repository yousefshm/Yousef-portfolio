import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCurriculum } from '../src/lib/curriculum.ts';
import { parseLessonText } from '../src/lib/parse.ts';

const sample = [
  '---\ntitle: T\n---',
  '## In short\n\n- S',
  '## Idea\n\nI',
  '## Key terms\n\n- **Term (T):** meaning',
  '## How it works\n\n1. a\n2. b',
  '## X vs Y\n\nZ',
  '## Complexity\n\nO(n)',
  '## Common mistakes\n\n- M',
  '## Check yourself\n\n- Why? Because.',
  '## References\n\n- [Docs](https://example.com/a)',
].join('\n\n');

test('reads the template sections and keeps other sections as extras', () => {
  const lesson = parseLessonText(sample, 'en');
  assert.equal(lesson.title, 'T');
  assert.deepEqual(lesson.summary, ['S']);
  assert.deepEqual(lesson.terms, [{ term: 'Term (T)', definition: 'meaning' }]);
  assert.deepEqual(lesson.steps, ['a', 'b']);
  assert.deepEqual(lesson.extras, [{ title: 'X vs Y', text: 'Z' }]);
  assert.equal(lesson.when, null);
  assert.deepEqual(lesson.mistakes, ['M']);
  assert.deepEqual(lesson.quiz, [{ question: 'Why?', answer: 'Because.' }]);
  assert.deepEqual(lesson.references, [{ title: 'Docs', url: 'https://example.com/a' }]);
});

test('a missing required section is an error', () => {
  assert.throws(() => parseLessonText(sample.replace('## Common mistakes', '## Other'), 'en'));
  assert.throws(() => parseLessonText('---\ntitle: T\n---\n\n## Idea\n\nI\n', 'en'));
});

test('references must be https links', () => {
  assert.throws(() => parseLessonText(sample.replace('https://example.com/a', 'http://example.com/a'), 'en'));
});

test('the curriculum rejects duplicate ids and unknown prerequisites', () => {
  const lesson = (id: string, extra = '') => `{ id: ${id}, status: published, level: beginner${extra} }`;
  const yaml = (lessons: string) => `- id: t\n  title: { ar: a, en: b }\n  description: { ar: a, en: b }\n  units:\n    - id: u\n      title: { ar: a, en: b }\n      lessons: [${lessons}]\n`;
  assert.throws(() => parseCurriculum(yaml(`${lesson('a')}, ${lesson('a')}`)));
  assert.throws(() => parseCurriculum(yaml(lesson('a', ', prerequisites: [missing]'))));
  assert.equal(parseCurriculum(yaml(lesson('a'))).length, 1);
});
