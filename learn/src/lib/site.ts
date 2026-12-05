/** Facts about the site's author and source, used in pages and structured data. */
export const AUTHOR = { name: 'Yousef Almotawea', alternateName: 'يوسف المطاوع', url: 'https://yousef.click/' };
export const AUTHOR_NAME = { ar: 'يوسف المطاوع', en: 'Yousef Almotawea' };
export const REPO = 'https://github.com/yousefshm/Yousef-portfolio';

/** "2026-12-05" as "5 December 2026" or "5 ديسمبر 2026" (Western digits in both). */
export function formatDate(isoDate: string, lang: 'ar' | 'en') {
  const locale = lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** Certificates, as confirmed by Yousef */
export const CERTIFICATES = [
  { name: 'CDMP Associate (DAMA International)' },
  { name: 'IBM Data Engineering Professional Certificate' },
  { name: 'AWS Certified Cloud Practitioner', inProgress: true },
];
