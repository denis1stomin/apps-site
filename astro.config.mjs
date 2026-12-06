import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://apps.denis1stomin.com',
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
