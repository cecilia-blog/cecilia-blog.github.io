import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const algorithm = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/algorithm' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['fundamentals', 'problems']).default('problems'),
    number: z.number().int().positive(),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
    topics: z.array(z.string()).default([]),
    /** Path under public/, e.g. "labs/merge-k-sorted-lists/index.html" */
    lab: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, algorithm };
