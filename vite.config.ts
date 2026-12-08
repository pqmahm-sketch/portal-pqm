import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works both locally and from a GitHub Pages subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
});
