import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luminatale.studio',
  adapter: netlify(),
  integrations: [sitemap()],
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
