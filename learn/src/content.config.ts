import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// content/ is the source of truth; each file holds both languages.
const lessons = defineCollection({
  loader: glob({ pattern: '*.md', base: './content' }),
});

export const collections = { lessons };
