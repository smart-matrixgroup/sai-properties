import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// base './' keeps every link relative, so the built site works on any host or sub-folder.
// Two pages: the website (index.html) and the admin panel (sm-admin/index.html).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: { input: { main: resolve(__dirname, 'index.html'), admin: resolve(__dirname, 'sm-admin/index.html') } }
  }
});
