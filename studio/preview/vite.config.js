// Builds the admin preview layer (preview.js) into the website's dist/sm-preview. Run by scripts/build-admin.mjs.
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const here = p => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  root: here('.'),
  base: './',
  logLevel: 'warn',
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: here('../../dist/sm-preview'),
    emptyOutDir: true,
    rollupOptions: { input: here('./preview.js'), output: { entryFileNames: 'preview.js', chunkFileNames: 'chunks/[name]-[hash].js' } }
  }
});
