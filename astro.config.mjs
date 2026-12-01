import { defineConfig } from 'astro/config';

export default defineConfig({
  build: {
    // Put the CSS in the page itself, so no separate stylesheet blocks the first paint.
    inlineStylesheets: 'always',
  },
});
