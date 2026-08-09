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
    rollupOptions: {
      input: getHtmlInputs(),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
