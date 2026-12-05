import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { highlightPython } from '../src/lib/highlight.ts';
import { read } from './files.ts';

test('highlighting never changes the code', () => {
  const files = readdirSync(new URL('../content/', import.meta.url), { recursive: true })
    .map((file) => String(file).replace(/[\\]/g, '/'))
    .filter((file) => file.endsWith('.py'));
  assert.ok(files.length >= 6);
  for (const file of files) {
    for (const line of read(file).split('\n')) {
      assert.equal(highlightPython(line).map((t) => t.text).join(''), line);
    }
  }
});
