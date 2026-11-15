import type { MetadataRoute } from 'next';
import { allEntries } from '@/lib/nav';
import { siteUrl } from '@/lib/site';

// Every NavEntry is a sitemap row. `lastModified` is left off on purpose: a build-time `new Date()` is both
// meaningless to crawlers and a prerender error under Cache Components. Set it from real content dates
// when a route has them.
export default function sitemap(): MetadataRoute.Sitemap {
  return allEntries.map(entry => ({
    url: `${siteUrl}${entry.path === '/' ? '' : entry.path}`,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
