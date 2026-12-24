import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// `npm run build` — обычная сборка для хостинга, `npm run build:preview` — один HTML-файл
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), mode === 'preview-file' && viteSingleFile()],
  build: { outDir: mode === 'preview-file' ? 'dist-preview' : 'dist' },
}));
