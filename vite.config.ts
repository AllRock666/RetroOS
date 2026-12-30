import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        os: resolve(__dirname, 'os/index.html'),
        associativeMemoryQa: resolve(__dirname, 'projects/associative-memory-qa/index.html'),
        veripoc: resolve(__dirname, 'projects/veripoc/index.html'),
      },
    },
  },
});
