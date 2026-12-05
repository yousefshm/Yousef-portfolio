/** Facts about the site's author and source, used in pages and structured data. */
export const AUTHOR = { name: 'Yousef Almotawea', url: 'https://yousef.click/' };
export const REPO = 'https://github.com/yousefshm/Yousef-portfolio';

/** "2026-12-05" as "5 December 2026" or "5 ديسمبر 2026" (Western digits in both). */
export function formatDate(isoDate: string, lang: 'ar' | 'en') {
  const locale = lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** Certificates as listed on yousef.click */
export const CERTIFICATES = [
  'CDMP Associate (DAMA International)',
  'IBM Data Engineering Professional Certificate',
  'AWS Certified Cloud Practitioner',
];
