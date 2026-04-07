import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite config for the frontend (static React site).
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 5173,
  },
});
