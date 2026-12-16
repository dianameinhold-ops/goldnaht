import { resolve } from 'node:path';
import { defineConfig } from 'vite';
export default defineConfig({ build: { rollupOptions: { input: {
  main: resolve(import.meta.dirname, 'index.html'),
  app: resolve(import.meta.dirname, 'app.html'),
  website: resolve(import.meta.dirname, 'website.html'),
  designkonzept: resolve(import.meta.dirname, 'designkonzept.html') } } } });
