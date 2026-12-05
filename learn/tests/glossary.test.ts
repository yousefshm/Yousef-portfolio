import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeAll } from '../src/lib/curriculum.ts';
import { buildGlossary, splitArabic, termKey } from '../src/lib/glossary.ts';
import { parseLessonText } from '../src/lib/parse.ts';
import { curriculum, read } from './files.ts';

const sources = placeAll(curriculum())
  .filter(({ lesson }) => lesson.status === 'published')
  .map((placed) => {
    const folder = `${placed.track.id}/${placed.lesson.id}`;
    return {
      placed,
      ar: parseLessonText(read(`${folder}/ar.md`), 'ar').terms,
      en: parseLessonText(read(`${folder}/en.md`), 'en').terms,
    };
  });

test('Arabic terms carry their English name', () => {
  assert.deepEqual(splitArabic('ترتيب مستقر (Stable sort)'), { name: 'ترتيب مستقر', english: 'Stable sort' });
  assert.throws(() => splitArabic('ترتيب مستقر'));
  assert.equal(termKey('V and E'), 'v-and-e');
});

test('every lesson names the same key terms in both languages', () => {
  const entries = buildGlossary(sources);
  const total = sources.reduce((n, s) => n + s.en.length, 0);
  assert.ok(entries.length > 0 && entries.length <= total);
  const keys = entries.map((e) => e.key);
  assert.equal(new Set(keys).size, keys.length);
  assert.ok(keys.every((key) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(key)));
});

test('a term used by two lessons is listed once, with both lessons', () => {
  const [a, b] = sources;
  const term = { term: 'Shared', definition: 'x' };
  const entries = buildGlossary([
    { placed: a.placed, ar: [{ term: 'مشترك (Shared)', definition: 'س' }], en: [term] },
    { placed: b.placed, ar: [{ term: 'مشترك (Shared)', definition: 'ص' }], en: [term] },
  ]);
  assert.equal(entries.length, 1);
  assert.equal(entries[0].ar.definition, 'س');
  assert.deepEqual(entries[0].lessons, [a.placed, b.placed]);
});

test('mismatched terms between languages are an error', () => {
  const { placed } = sources[0];
  assert.throws(() => buildGlossary([{ placed, ar: [{ term: 'أ (A)', definition: '' }], en: [{ term: 'B', definition: '' }] }]));
});
