import { getCollection } from 'astro:content';
import { parseFullLesson, parseLesson, toSlug, type Lang } from './parse';

export async function getFullLesson(slug: string, lang: Lang) {
  const entry = (await getCollection('lessons')).find((e) => toSlug(e.id) === slug);
  if (!entry) throw new Error(`Unknown lesson: ${slug}`);
  return parseFullLesson(entry.body ?? '', lang);
}

export async function getLessons(lang: Lang) {
  const entries = await getCollection('lessons');
  return entries
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => ({ slug: toSlug(entry.id), ...parseLesson(entry.body ?? '', lang) }));
}
