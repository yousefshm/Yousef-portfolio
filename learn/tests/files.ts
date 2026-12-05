import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { parseCurriculum } from '../src/lib/curriculum.ts';

const root = new URL('../content/', import.meta.url);
export const read = (path: string) => readFileSync(new URL(path, root), 'utf8').replace(/\r\n/g, '\n');
export const exists = (path: string) => existsSync(new URL(path, root));
export const list = (path: string) => readdirSync(new URL(path, root));
export const curriculum = () => parseCurriculum(read('curriculum.yaml'));
export const code = (folder: string, name: string) => read(`${folder}/${name}`).replace(/\n$/, '');
