import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL (and BASE_PATH when served from a sub-path, e.g. /nico.dev) in the deploy environment.
const site = process.env.SITE_URL || 'https://nico.dev';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
