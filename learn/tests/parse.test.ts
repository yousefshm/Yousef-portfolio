import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCurriculum } from '../src/lib/curriculum.ts';
import { parseLessonText } from '../src/lib/parse.ts';

test('reads the template sections and keeps other sections as extras', () => {
  const lesson = parseLessonText(
    '---\ntitle: T\n---\n\n## Idea\n\nI\n\n## How it works\n\n1. a\n2. b\n\n## X vs Y\n\nZ\n\n## Complexity\n\nO(n)\n\n## Check yourself\n\n- Why? Because.\n',
    'en',
  );
  assert.equal(lesson.title, 'T');
  assert.deepEqual(lesson.steps, ['a', 'b']);
  assert.deepEqual(lesson.extras, [{ title: 'X vs Y', text: 'Z' }]);
  assert.equal(lesson.when, null);
  assert.deepEqual(lesson.quiz, [{ question: 'Why?', answer: 'Because.' }]);
});

test('a missing required section is an error', () => {
  assert.throws(() => parseLessonText('---\ntitle: T\n---\n\n## Idea\n\nI\n', 'en'));
});

test('the curriculum rejects duplicate ids and unknown prerequisites', () => {
  const lesson = (id: string, extra = '') => `{ id: ${id}, status: published, level: beginner${extra} }`;
  const yaml = (lessons: string) => `- id: t\n  title: { ar: a, en: b }\n  description: { ar: a, en: b }\n  units:\n    - id: u\n      title: { ar: a, en: b }\n      lessons: [${lessons}]\n`;
  assert.throws(() => parseCurriculum(yaml(`${lesson('a')}, ${lesson('a')}`)));
  assert.throws(() => parseCurriculum(yaml(lesson('a', ', prerequisites: [missing]'))));
  assert.equal(parseCurriculum(yaml(lesson('a'))).length, 1);
});
