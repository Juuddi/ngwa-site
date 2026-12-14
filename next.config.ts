import type { NextConfig } from 'next';
import { posts } from './lib/journal';

/**
 * A redirect to /events or /journal. On the live site those pages are hidden (`hidden` in lib/nav.ts), so the old
 * URL goes to `fallback` instead, as a temporary redirect that browsers won't remember once the pages come back.
 */
function toHiddenPage(source: string, destination: string, fallback: string) {
  return process.env.VERCEL_ENV === 'production'
    ? { source, destination: fallback, permanent: false }
    : { source, destination, permanent: true };
}

const nextConfig: NextConfig = {
  // Cache Components: data is dynamic by default and you opt into caching with `use cache` + cacheLife().
  // Route segment configs (`revalidate`, `dynamic`, `runtime`) are not available. See docs/recipes/cached-data.md.
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Off until vercel/next.js#100267 is fixed: a dev server restarted on the on-disk Turbopack cache can get stuck
    // in an endless "HMR hash mismatch" reload loop. Costs a cold compile after each `next dev` restart.
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  // Permanent redirects from the WordPress site's URLs, so old links, Instagram bios, and search results land.
  async redirects() {
    return [
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/walk-faq', destination: '/walk-with-us#faq', permanent: true },
      { source: '/sponsors', destination: '/brand-partnerships', permanent: true },
      { source: '/sponsoring-faq', destination: '/brand-partnerships#faq', permanent: true },
      toHiddenPage('/walking-education-series', '/events', '/walk-with-us'),
      toHiddenPage('/blog', '/journal', '/'),
      { source: '/testimonials', destination: '/about', permanent: true },
      { source: '/testimonial/:slug*', destination: '/about', permanent: true },
      { source: '/community-guide', destination: '/local-guide', permanent: true },
      { source: '/team/:slug*', destination: '/about', permanent: true },
      ...posts.map(post => toHiddenPage(post.legacyPath, `/journal/${post.slug}`, '/')),
    ];
  },
  images: {
    // Add hosts for any external images rendered with next/image.
    remotePatterns: [],
  },
};

export default nextConfig;
