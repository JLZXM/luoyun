import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// 拼接站点 base，部署在子路径（/blog）时链接也正确
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// 站内图片（/images/xx.jpg）补上 base，外链原样返回
export function asset(src: string) {
  return src.startsWith('/') ? url(src) : src;
}

export function postSlug(post: Post) {
  return post.id.startsWith('github-weekly-') ? post.id : String(Number.parseInt(post.id, 10));
}

export function postUrl(post: Post) {
  return url(`/posts/${postSlug(post)}/`);
}

// 同日文章仍按编号倒序，周报使用独立的日期标识。
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()
    || postSlug(b).localeCompare(postSlug(a), 'en', { numeric: true }));
}

export function formatDate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
}

export function readingMinutes(body = '') {
  // 中文按字、英文按词粗略估算
  const cjk = (body.match(/[一-龥]/g) || []).length;
  const words = (body.replace(/[一-龥]/g, ' ').match(/\b\w+\b/g) || []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

export function groupByYear(posts: Post[]) {
  const groups = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.date.getFullYear();
    groups.set(year, [...(groups.get(year) || []), post]);
  }
  return [...groups.entries()];
}
