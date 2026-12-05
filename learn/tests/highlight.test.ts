import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { highlightPython } from '../src/lib/highlight.ts';

test('highlighting never changes the code', () => {
  const dir = new URL('../content/', import.meta.url);
  for (const file of readdirSync(dir)) {
    const source = readFileSync(new URL(file, dir), 'utf8').replace(/\r\n/g, '\n');
    const code = source.match(/```python\n([\s\S]*?)\n```/)![1];
    for (const line of code.split('\n')) {
      assert.equal(highlightPython(line).map((t) => t.text).join(''), line);
    }
  }
});
