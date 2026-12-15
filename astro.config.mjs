// Address settings come from src/data/site.json, so moving the site is a one-file change.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  site: site.siteUrl,
  base: site.basePath || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/thank-you') })],
});
