import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseLesson, toSlug } from '../src/lib/parse.ts';

const dir = new URL('../content/', import.meta.url);

test('every lesson has a title and idea in both languages', () => {
  const files = readdirSync(dir).filter((name) => name.endsWith('.md'));
  assert.ok(files.length >= 3);
  for (const file of files) {
    const body = readFileSync(new URL(file, dir), 'utf8');
    for (const lang of ['ar', 'en'] as const) {
      const { title, idea } = parseLesson(body, lang);
      assert.ok(title && idea, `${file} ${lang}`);
    }
  }
});

test('slug drops the ordering prefix', () => {
  assert.equal(toSlug('01-bubble-sort'), 'bubble-sort');
});
