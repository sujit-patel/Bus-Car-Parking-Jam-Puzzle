import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: 'dev.html'
    }
  },
  server: {
    port: 3000,
    open: false
  }
});
