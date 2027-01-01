import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { htmlPartials } from './scripts/html-partials.js';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/Portfolio/',
  plugins: [htmlPartials(root)],
  html: {
    additionalAssetSources: {
      a: {
        srcAttributes: ['href'],
        filter: ({ value }) => value.startsWith('/src/assets/'),
      },
    },
  },
  build: {
    // Keep small assets as separate files; this also preserves direct-download links.
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        index: path.resolve(root, 'index.html'),
        modding: path.resolve(root, 'TRM.html'),
        escapeRoom: path.resolve(root, 'project-un-tyneley-demise.html'),
      },
    },
  },
});
