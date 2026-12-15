// Content Collections: khai báo "khuôn" cho bài viết và project.
// Nếu frontmatter của một bài sai khuôn (thiếu title, sai ngày...), build sẽ báo lỗi ngay.
import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const blog = defineCollection({
  // Bài nằm trong src/content/blog/vi/*.md và src/content/blog/en/*.md
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['vi', 'en']),
    category: z.enum(['network', 'system', 'devops', 'helpdesk']),
    tags: z.array(z.string()).default([]),
    // Hai bản vi/en của cùng một bài dùng chung translationKey để nút đổi ngôn ngữ tìm được nhau.
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: file('./src/content/projects.json'),
  schema: z.object({
    order: z.number(),
    title: z.object({ vi: z.string(), en: z.string() }),
    summary: z.object({ vi: z.string(), en: z.string() }),
    tech: z.array(z.string()),
    image: z.string().optional(), // đường dẫn trong public/, vd: /images/homelab.png
    repo: z.string().url().optional(),
    postKey: z.string().optional(), // translationKey của bài viết về project này
  }),
});

export const collections = { blog, projects };
