import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://overdott.com',
  output: 'static',
  vite: {
    build: {
      sourcemap: false,
    },
  },
});