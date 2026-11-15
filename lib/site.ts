// The one file to edit when forking. Everything else (metadata, JSON-LD, OG images, the manifest,
// robots, the sitemap, the header, the plain-text renderer) reads from here.

const productionUrl = 'https://example.com';

export const siteName = 'Site Name';
export const siteDescription = 'A short description of this site, used for meta tags and social cards.';
export const siteAuthor = 'Your Name';
export const siteEmail = 'hello@example.com';
export const siteLocale = 'en_US';
export const siteLanguage = 'en';

// Public profiles. Feeds JSON-LD `sameAs`, the contact page, the footer, and the plain-text renderer.
export type SiteLink = { label: string; href: string };
export const siteLinks: readonly SiteLink[] = [{ label: 'github', href: 'https://github.com/your-handle' }];

// NEXT_PUBLIC_SITE_URL wins. Otherwise production deploys use the production URL and Vercel previews use
// their own deployment URL, so preview OG images and canonicals point at the preview, not at production.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_ENV === 'production'
    ? productionUrl
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : productionUrl);

export const siteHost = new URL(siteUrl).host;
