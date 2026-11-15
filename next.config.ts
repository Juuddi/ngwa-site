import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cache Components: data is dynamic by default and you opt into caching with `use cache` + cacheLife().
  // Route segment configs (`revalidate`, `dynamic`, `runtime`) are not available. See docs/recipes/cached-data.md.
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  images: {
    // Add hosts for any external images rendered with next/image.
    remotePatterns: [],
  },
};

export default nextConfig;
