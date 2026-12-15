import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** Bài đã xuất bản của một ngôn ngữ, mới nhất trước. Bài draft chỉ hiện khi chạy dev. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** id "vi/cloudflare-tunnel" -> slug "cloudflare-tunnel" */
export function postSlug(post: Post): string {
  return post.id.split('/').slice(1).join('/');
}

export function postUrl(post: Post): string {
  return `/${post.data.lang}/blog/${postSlug(post)}/`;
}

/** Ước lượng thời gian đọc: ~200 từ/phút. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function tagUrl(lang: Lang, tag: string): string {
  return `/${lang}/tags/${encodeURIComponent(tag)}/`;
}
