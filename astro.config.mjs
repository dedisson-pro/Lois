// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// On Vercel, VERCEL_PROJECT_PRODUCTION_URL holds the production domain (custom domain if one is added).
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: vercelDomain ? `https://${vercelDomain}` : 'https://lois.vercel.app',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { format: 'directory' },
});
