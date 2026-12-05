import curriculumText from '../../content/curriculum.yaml?raw';
import { parseCurriculum, placeAll, type Placed } from './curriculum';
import { parseLessonText, type Lang } from './parse';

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
