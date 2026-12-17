import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://eefunction.brbrsoft.com',
  integrations: [sitemap({ filter: (url) => !/^\/legal\/?$/.test(new URL(url).pathname) })],
  devToolbar: { enabled: false },
  output: 'static',
  trailingSlash: 'never',
});
