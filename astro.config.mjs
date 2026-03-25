import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://0xAF.org',
  output: 'static',
  compressHTML: true,
  build: {
    assets: '_assets',
  },
});
