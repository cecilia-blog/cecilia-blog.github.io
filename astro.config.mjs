import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// GitHub Pages:
// - project site  https://<user>.github.io/<repo>/  -> base: '/<repo>'
// - user site     https://<user>.github.io/         -> base: '/'
export default defineConfig({
  site: 'https://cecilia-blog.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
