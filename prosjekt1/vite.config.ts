import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config'; // Importer fra vitest/config

export default defineConfig({
  base: '/project1/',
  plugins: [react()],
  server: {
    open: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: 'src/test/setup.ts',
    include: ['**/*.{test,spec}.?(c|m)[jt]s?(x)'],
  },
});
