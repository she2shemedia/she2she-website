// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.she2shemedia.com',
  trailingSlash: 'ignore',
  // Put the CSS inside each page instead of separate files, so the first view doesn't wait for extra downloads
  build: { inlineStylesheets: 'always' },
});
