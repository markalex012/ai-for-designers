// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub Pages project site: https://markalex012.github.io/ai-for-designers/
// Owner decision 2026-12-07: every locale is prefixed (/en/, /he/, /ru/).
export default defineConfig({
  site: 'https://markalex012.github.io',
  base: '/ai-for-designers',
  trailingSlash: 'always',
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'he', 'ru'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
