import type { Lang } from './parse';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** path is relative to the language root, e.g. "" or "lessons/dijkstra/" */
export const href = (lang: Lang, path = ''): string => `${base}/${lang}/${path}`;
