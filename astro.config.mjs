import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://dev-ehtisham.netlify.app',
  output: 'static',
  build: {
    format: 'directory'
  },
  integrations: [tailwind()],
  server: {
    port: 4322,
    host: true
  },
});
