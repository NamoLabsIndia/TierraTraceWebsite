import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build:preview` inlines everything into one preview.html you can open by double-clicking.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === 'singlefile' ? [viteSingleFile()] : [])],
  publicDir: mode === 'singlefile' ? false : 'public',
  // One CSS file keeps the cascade identical to the old single bundle while the JS is split per route.
  build: mode === 'singlefile' ? { outDir: 'preview', assetsInlineLimit: 100_000_000 } : { cssCodeSplit: false },
}));
