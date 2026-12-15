import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // big media files dropped in while the dev server runs crash the Windows watcher (EBUSY)
  server: { watch: { ignored: ['**/public/media/**', '**/public/portrait/**'] } },
});
