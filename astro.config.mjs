// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hijb.cloud',
  // Trang gốc "/" chuyển về bản tiếng Việt.
  redirects: {
    '/': '/vi/',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});