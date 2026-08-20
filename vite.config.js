import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

// Dynamically discover all HTML files in the root directory for multi-page build
function getHtmlInputs() {
  const files = fs.readdirSync(__dirname);
  const inputs = {};
  files.forEach((file) => {
    if (file.endsWith('.html')) {
      const name = file.replace(/\.html$/, '');
      inputs[name === 'index' ? 'main' : name] = resolve(__dirname, file);
    }
  });
  return inputs;
}

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Never inline images as base64 — always keep them as separate files with cache headers
    assetsInlineLimit: 0,
    // Enable terser for smaller JS output
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: false, // Keep console for debugging; set true for production
        passes: 2,
      },
    },
    rollupOptions: {
      input: getHtmlInputs(),
      output: {
        // Put all assets in a flat assets dir so Netlify cache headers work
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
