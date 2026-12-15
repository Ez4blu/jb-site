// @ts-check
import { defineConfig } from 'astro/config';

// Đổi "site" thành domain thật của bạn khi đã mua domain.
export default defineConfig({
  site: 'https://tenban.dev',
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
