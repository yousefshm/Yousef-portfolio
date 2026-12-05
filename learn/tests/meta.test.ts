import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeAll } from '../src/lib/curriculum.ts';
import { lastCommitDate } from '../src/lib/git.ts';
import { readingMinutes } from '../src/lib/parse.ts';
import { formatDate } from '../src/lib/site.ts';
import { curriculum } from './files.ts';

test('reading time counts words, not frontmatter', () => {
  assert.equal(readingMinutes('---\ntitle: T\n---\n\nshort'), 1);
  assert.equal(readingMinutes(`---\ntitle: T\n---\n\n${'word '.repeat(1000)}`), 5);
});

test('every published lesson has a last-updated date from git', () => {
  // needs the full history: CI checks out with fetch-depth: 0
  for (const { track, lesson } of placeAll(curriculum()).filter((p) => p.lesson.status === 'published')) {
    assert.match(lastCommitDate(`learn/content/${track.id}/${lesson.id}`) ?? '', /^\d{4}-\d{2}-\d{2}$/, lesson.id);
  }
  assert.equal(lastCommitDate('learn/content/no-such-folder'), null);
});

test('dates read the same day in both languages', () => {
  assert.equal(formatDate('2026-12-05', 'en'), '5 December 2026');
  assert.match(formatDate('2026-12-05', 'ar'), /^5 .+ 2026$/);
});
