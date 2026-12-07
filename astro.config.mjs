// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://aether8.ai',
  output: 'static',
  // Cookieless Vercel Web Analytics (enable it once in the Vercel project's Analytics tab).
  adapter: vercel({ webAnalytics: { enabled: true } }),
  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()]
  }
});