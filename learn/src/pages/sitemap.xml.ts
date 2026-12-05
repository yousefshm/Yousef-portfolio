import type { APIRoute } from 'astro';
import { LANGS } from '../i18n/ui';
import { lessonMeta, publishedLessons, trackMap, tracks } from '../lib/lessons';
import { href } from '../lib/url';

/** Every indexable page, in both languages, with hreflang alternates. Old redirect pages are left out. */
export const GET: APIRoute = ({ site }) => {
  const pages: { path: string; updated?: string | null }[] = [
    { path: '' },
    { path: 'interview/' },
    { path: 'glossary/' },
    ...tracks.filter((track) => trackMap('en', track.id).published > 0).map((track) => ({ path: `${track.id}/` })),
    ...publishedLessons('en').map(({ track, lesson }) => ({
      path: `${track.id}/${lesson.id}/`,
      updated: lessonMeta(track.id, lesson.id, 'en').updated,
    })),
  ];
  const loc = (lang: string, path: string) => new URL(href(lang as 'ar' | 'en', path), site).href;
  const urls = pages.flatMap(({ path, updated }) =>
    LANGS.map((lang) => [
      '  <url>',
      `    <loc>${loc(lang, path)}</loc>`,
      ...(updated ? [`    <lastmod>${updated}</lastmod>`] : []),
      ...LANGS.map((other) => `    <xhtml:link rel="alternate" hreflang="${other}" href="${loc(other, path)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('en', path)}"/>`,
      '  </url>',
    ].join('\n')),
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
