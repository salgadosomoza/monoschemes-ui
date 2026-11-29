import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { themeScript } from '@monoschemes/ui';

export default defineConfig({
  plugins: [
    {
      name: 'monoschemes-first-paint-theme',
      transformIndexHtml: {
        order: 'pre',
        handler: () => [{ tag: 'script', children: themeScript, injectTo: 'head-prepend' }],
      },
    },
    react(),
  ],
});
