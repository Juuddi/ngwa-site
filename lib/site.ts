// The one file to edit when forking. Everything else (metadata, JSON-LD, OG images, the manifest,
// robots, the sitemap, the header, the plain-text renderer) reads from here.

const productionUrl = 'https://nogirlwalksalone.com';

export const siteName = 'No Girl Walks Alone';
export const siteDescription =
  'A free weekly walking community bringing women together from all walks of life. An Austin, TX based 501(c)(3) nonprofit.';
export const siteAuthor = 'No Girl Walks Alone';
export const siteEmail = 'nogirlwalksalone@gmail.com';
// Fundraising questions, and the founder's direct address for donor meetings.
export const fundraisingEmail = 'fundraising@nogirlwalksalone.com';
export const founderEmail = 'maddie@nogirlwalksalone.com';
export const siteLocale = 'en_US';
export const siteLanguage = 'en';

// Public profiles. Feeds JSON-LD `sameAs`, the contact page, the footer, and the plain-text renderer.
export type SiteLink = { label: string; href: string };
export const siteLinks: readonly SiteLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/nogirlwalksalone/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@nogirlwalksalone' },
];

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
