// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { caseStudyLinks, caseStudySections } from './src/lib/case-study-markdown.ts';

export default defineConfig({
  site: 'https://jdalbpd.me',
  integrations: [react()],
  markdown: {
    processor: satteri({ hastPlugins: [caseStudyLinks, caseStudySections] }),
  },
  i18n: {
    locales: ['en', 'it'],
    defaultLocale: 'en',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
