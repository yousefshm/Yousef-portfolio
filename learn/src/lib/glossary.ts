import type { Placed } from './curriculum';
import type { LessonText } from './parse';

type Term = LessonText['terms'][number];

/** Arabic terms are written "عربي (English)"; English terms are just "English". */
export function splitArabic(term: string) {
  const match = term.match(/^(.+?)\s*\(([^()]+)\)$/);
  if (!match) throw new Error(`Arabic term needs its English name in parentheses: ${term}`);
  return { name: match[1], english: match[2] };
}

/** A stable anchor for a term, made from its English name. */
export const termKey = (english: string) =>
  english.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export interface GlossaryEntry {
  key: string;
  ar: { name: string; english: string; definition: string };
  en: { name: string; definition: string };
  /** lessons that use the term, in learning order */
  lessons: Placed[];
}

export interface GlossarySource {
  placed: Placed;
  ar: Term[];
  en: Term[];
}

/**
 * Builds the glossary from the key terms of each lesson. The Arabic and English
 * lists of a lesson must name the same terms in the same order. When a term
 * appears in several lessons, the first lesson's definition is kept.
 */
export function buildGlossary(sources: GlossarySource[]): GlossaryEntry[] {
  const entries = new Map<string, GlossaryEntry>();
  for (const { placed, ar, en } of sources) {
    const where = `${placed.track.id}/${placed.lesson.id}`;
    if (ar.length !== en.length) throw new Error(`Key terms differ in count between languages: ${where}`);
    ar.forEach((arTerm, i) => {
      const { name, english } = splitArabic(arTerm.term);
      if (english !== en[i].term) throw new Error(`Key term ${i + 1} differs between languages in ${where}: ${english} / ${en[i].term}`);
      const key = termKey(english);
      const entry = entries.get(key);
      if (entry) {
        if (!entry.lessons.includes(placed)) entry.lessons.push(placed);
        return;
      }
      entries.set(key, {
        key,
        ar: { name, english, definition: arTerm.definition },
        en: { name: en[i].term, definition: en[i].definition },
        lessons: [placed],
      });
    });
  }
  return [...entries.values()];
}
