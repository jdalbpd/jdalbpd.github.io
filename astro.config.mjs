// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jdalbpd.me',
  integrations: [react()],
  i18n: {
    locales: ['en', 'it'],
    defaultLocale: 'en',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
