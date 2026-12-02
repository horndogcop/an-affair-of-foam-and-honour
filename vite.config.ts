import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const base = process.env.VITE_BASE_PATH || '/';

  return {
    // Use /<repo>/ for GitHub project pages and / for a custom domain.
    base,
    plugins: [
      {
        name: 'base-prefix-artwork-assets',
        enforce: 'pre',
        transform(source, id) {
          if (!id.replaceAll('\\\\', '/').endsWith('/src/data/artworks.ts')) {
            return null;
          }

          // These image URLs are kept as strings in artworks.ts rather than
          // imported, so add Vite's configured base URL for project pages.
          return source.replace(
            /imageUrl:\s*"\\/src\\/assets\\/images\\/([^"]+)"/g,
            'imageUrl: import.meta.env.BASE_URL + "src/assets/images/$1"',
          );
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so the base-prefixed artwork URLs resolve.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
