import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yousef.click',
  base: '/learn',
  trailingSlash: 'always',
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
