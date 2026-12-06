import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        portfolio: resolve('index.html'),
        about: resolve('about.html')
      }
    }
  },
  server: {
    port: 3000,
    host: true
  }
});
