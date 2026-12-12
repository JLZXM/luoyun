import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  // 普通文章沿用序号，周报独立按日期命名，避免待审 PR 占用下一篇文章的编号。
  loader: glob({ pattern: ['**/[0-9]*.md', 'github-weekly-????-??-??.md'], base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['life', 'tech', 'ai', 'tools']),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
