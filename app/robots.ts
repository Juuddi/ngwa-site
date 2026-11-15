import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

// Only the production deployment is indexable. Previews and local builds tell crawlers to stay out, so a
// preview URL never competes with the real site in search results.
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production';

  if (!isProduction || process.env.VERCEL_ENV === 'preview') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
