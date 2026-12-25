import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE = {
  title: 'Cecilia Blog',
  description: '一个关于算法、学习与研究的个人博客。每两天一篇。',
  author: 'Cecilia',
};

/** Prefix an internal path with the configured base, e.g. url('posts/') -> '/cecilia-blog/posts/'. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function seriesNo(n: number): string {
  return String(n).padStart(3, '0');
}

const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;

export async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  return (await getCollection('posts', visible)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export async function getLessons(): Promise<CollectionEntry<'algorithm'>[]> {
  return (await getCollection('algorithm', visible)).sort((a, b) => b.data.number - a.data.number);
}
