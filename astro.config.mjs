import { defineConfig } from 'astro/config';

// The GitHub Pages workflow supplies SITE_URL and BASE_PATH, so the same code
// works at username.github.io/retro-metro and later on a custom domain.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
