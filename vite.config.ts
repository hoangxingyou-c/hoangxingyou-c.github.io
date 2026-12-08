import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the static output can be hosted at any path.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 4340, strictPort: true },
});
