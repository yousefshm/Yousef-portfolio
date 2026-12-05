import curriculumText from '../../content/curriculum.yaml?raw';
import { parseCurriculum, placeAll, type Placed } from './curriculum';
import { lastCommitDate } from './git';
import { buildGlossary, termKey } from './glossary';
import { parseLessonText, readingMinutes, type Lang } from './parse';

// every file in content/<track>/<lesson>/, read as text at build time
const files = import.meta.glob('../../content/*/*/*', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const tracks = parseCurriculum(curriculumText);

function lessonFiles(track: string, lesson: string) {
  const prefix = `../../content/${track}/${lesson}/`;
  const names = Object.keys(files).filter((path) => path.startsWith(prefix)).map((path) => path.slice(prefix.length));
  const codeName = names.find((name) => name.endsWith('.py') && !name.startsWith('test_'));
  const read = (name: string) => files[prefix + name];
  if (!read('ar.md') || !read('en.md') || !codeName) throw new Error(`Lesson folder is incomplete: ${track}/${lesson}`);
  return { read, codeName };
}

export interface LessonSummary extends Placed {
  title: string;
  idea: string;
}

/** Published lessons in learning order, optionally within one track. */
export function publishedLessons(lang: Lang, trackId?: string): LessonSummary[] {
  return placeAll(tracks)
    .filter(({ track, lesson }) => lesson.status === 'published' && (!trackId || track.id === trackId))
    .map((placed) => {
      const { title, idea } = parseLessonText(lessonFiles(placed.track.id, placed.lesson.id).read(`${lang}.md`), lang);
      return { ...placed, title, idea };
    });
}

export function getLesson(trackId: string, lessonId: string, lang: Lang) {
  const { read, codeName } = lessonFiles(trackId, lessonId);
  return {
    ...parseLessonText(read(`${lang}.md`), lang),
    code: read(codeName).replace(/\r\n/g, '\n').replace(/\n$/, ''),
    codeName,
    visualization: read('visualization.md') ?? '',
  };
}

/** Every key term of the published lessons, both languages paired. */
export function glossary() {
  return buildGlossary(
    placeAll(tracks)
      .filter(({ lesson }) => lesson.status === 'published')
      .map((placed) => {
        const { read } = lessonFiles(placed.track.id, placed.lesson.id);
        return { placed, ar: parseLessonText(read('ar.md'), 'ar').terms, en: parseLessonText(read('en.md'), 'en').terms };
      }),
  );
}

/** Glossary anchors for a lesson's key terms, in the order they appear. */
export function termKeys(trackId: string, lessonId: string) {
  return parseLessonText(lessonFiles(trackId, lessonId).read('en.md'), 'en').terms.map((item) => termKey(item.term));
}

/** Facts shown under a lesson's title: reading time, last update and prerequisites. */
export function lessonMeta(trackId: string, lessonId: string, lang: Lang) {
  const { read } = lessonFiles(trackId, lessonId);
  const all = placeAll(tracks);
  const here = all.find((p) => p.lesson.id === lessonId)!;
  const prerequisites = (here.lesson.prerequisites ?? []).map((id) => {
    const p = all.find((other) => other.lesson.id === id)!;
    const published = p.lesson.status === 'published';
    return {
      title: published ? parseLessonText(lessonFiles(p.track.id, id).read(`${lang}.md`), lang).title : p.lesson.title![lang],
      path: published ? `${p.track.id}/${id}/` : null,
    };
  });
  return {
    minutes: readingMinutes(read(`${lang}.md`)),
    updated: lastCommitDate(`learn/content/${trackId}/${lessonId}`),
    prerequisites,
  };
}

export interface MapLesson {
  id: string;
  title: string;
  published: boolean;
  level?: string;
}

/** One track with all its units and lessons, planned ones included, in learning order. */
export function trackMap(lang: Lang, trackId: string) {
  const track = tracks.find((t) => t.id === trackId);
  if (!track) throw new Error(`Unknown track: ${trackId}`);
  const units = track.units.map((unit) => ({
    unit,
    lessons: unit.lessons.map((lesson): MapLesson => {
      const published = lesson.status === 'published';
      const title = published
        ? parseLessonText(lessonFiles(track.id, lesson.id).read(`${lang}.md`), lang).title
        : lesson.title![lang];
      return { id: lesson.id, title, published, level: lesson.level };
    }),
  }));
  const all = units.flatMap((u) => u.lessons);
  return { track, units, published: all.filter((l) => l.published).length, total: all.length };
}
