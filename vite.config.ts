import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves this project from /<repository-name>/.
  // Update this value if the project moves to a custom domain.
  base: '/siege-institute/',
  plugins: [react()],
});
