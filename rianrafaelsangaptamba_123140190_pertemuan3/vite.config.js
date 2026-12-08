import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Konfigurasi Vite dan Vitest
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setupTests.js',
  },
});