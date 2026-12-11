import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the built files load correctly from file:// inside Electron
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  build: { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 4000 },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
} as any);
