import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeAll } from '../src/lib/curriculum.ts';
import { parseLessonText } from '../src/lib/parse.ts';
import { curriculum, exists, list, read } from './files.ts';

const all = placeAll(curriculum());

test('every published lesson has both languages, code and a Python test', () => {
  const published = all.filter(({ lesson }) => lesson.status === 'published');
  assert.ok(published.length >= 3);
  for (const { track, lesson } of published) {
    const folder = `${track.id}/${lesson.id}`;
    for (const lang of ['ar', 'en'] as const) assert.ok(parseLessonText(read(`${folder}/${lang}.md`), lang).title, folder);
    const files = list(folder);
    assert.equal(files.filter((f) => f.endsWith('.py') && !f.startsWith('test_')).length, 1, `${folder} code file`);
    assert.ok(files.some((f) => /^test_.+\.py$/.test(f)), `${folder} Python test`);
  }
});

test('every lesson folder on disk is listed in the curriculum', () => {
  for (const track of list('').filter((name) => !name.includes('.'))) {
    for (const lesson of list(track)) {
      const entry = all.find((p) => p.track.id === track && p.lesson.id === lesson);
      assert.equal(entry?.lesson.status, 'published', `${track}/${lesson}`);
    }
  }
});

test('planned lessons have no folder yet', () => {
  for (const { track, lesson } of all.filter((p) => p.lesson.status === 'planned')) {
    assert.ok(!exists(`${track.id}/${lesson.id}`), lesson.id);
  }
});
