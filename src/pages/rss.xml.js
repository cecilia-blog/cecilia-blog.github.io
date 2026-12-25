import rss from '@astrojs/rss';
import { getLessons, getPosts, SITE } from '../lib/site';

export async function GET(context) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const posts = (await getPosts()).map((p) => ({
    title: p.data.title,
    description: p.data.description,
    pubDate: p.data.pubDate,
    link: `${base}/posts/${p.id}/`,
  }));
  const lessons = (await getLessons()).map((l) => ({
    title: `[Algorithm] ${l.data.title}`,
    description: l.data.description,
    pubDate: l.data.pubDate,
    link: `${base}/algorithm/${l.id}/`,
  }));
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: [...posts, ...lessons].sort((a, b) => b.pubDate - a.pubDate),
  });
}
