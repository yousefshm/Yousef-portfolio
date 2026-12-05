import { parse } from 'yaml';
import type { Lang } from './parse';

export type Text = Record<Lang, string>;
export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface CurriculumLesson {
  id: string;
  status: 'published' | 'planned';
  level?: Level;
  prerequisites?: string[];
  /** planned lessons only; published lessons take their title from ar.md / en.md */
  title?: Text;
}
export interface Unit { id: string; title: Text; lessons: CurriculumLesson[] }
export interface Track { id: string; title: Text; description: Text; units: Unit[] }
export interface Placed { track: Track; unit: Unit; lesson: CurriculumLesson }

/** Parses content/curriculum.yaml and checks that it is consistent. */
export function parseCurriculum(text: string): Track[] {
  const tracks = parse(text) as Track[];
  const all = placeAll(tracks);
  const ids = new Set<string>();
  for (const track of tracks) {
    if (!(track.title?.ar && track.title?.en && track.description?.ar && track.description?.en)) {
      throw new Error(`Track needs ar and en title and description: ${track.id}`);
    }
  }
  for (const { track, lesson } of all) {
    if (ids.has(lesson.id)) throw new Error(`Duplicate lesson id: ${lesson.id}`);
    ids.add(lesson.id);
    if (lesson.status === 'planned' && !(lesson.title?.ar && lesson.title?.en)) {
      throw new Error(`Planned lesson needs ar and en titles: ${track.id}/${lesson.id}`);
    }
    if (lesson.status === 'published' && !lesson.level) throw new Error(`Published lesson needs a level: ${lesson.id}`);
  }
  for (const { lesson } of all) {
    for (const need of lesson.prerequisites ?? []) {
      if (!ids.has(need)) throw new Error(`${lesson.id} needs unknown lesson ${need}`);
    }
  }
  return tracks;
}

/** Every lesson in learning order, with its track and unit. */
export function placeAll(tracks: Track[]): Placed[] {
  return tracks.flatMap((track) => track.units.flatMap((unit) => unit.lessons.map((lesson) => ({ track, unit, lesson }))));
}
