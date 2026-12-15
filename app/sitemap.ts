import type { MetadataRoute } from 'next';
import { posts } from '@/lib/journal';
import { allEntries, isHidden, navEntry } from '@/lib/nav';
import { siteUrl } from '@/lib/site';

// Every NavEntry is a sitemap row, plus journal posts with their real dates. `lastModified` is left off the
// pages on purpose: a build-time `new Date()` is meaningless to crawlers and a prerender error under Cache
// Components.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...allEntries
      .filter(entry => !isHidden(entry) && !entry.noIndex)
      .map(entry => ({
        url: `${siteUrl}${entry.path === '/' ? '' : entry.path}`,
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
      })),
    ...(isHidden(navEntry('/journal')) ? [] : posts).map(post => ({
      url: `${siteUrl}/journal/${post.slug}`,
      lastModified: post.date,
      changeFrequency: 'yearly' as const,
      priority: 0.4,
    })),
  ];
}
