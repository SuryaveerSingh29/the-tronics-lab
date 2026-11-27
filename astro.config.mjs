// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Change this to your real domain once you have one.
// Canonical URLs, Open Graph URLs and the sitemap all use it.
export default defineConfig({
  site: 'https://thetronicslab.com',
  integrations: [mdx(), sitemap()],
  trailingSlash: 'always',
  build: { format: 'directory' },
});
