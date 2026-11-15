import type { Metadata, MetadataRoute } from 'next';
import { siteDescription, siteLocale, siteName } from '@/lib/site';

// One entry per page. It drives the header, the page heading, <title> and description, the og/twitter
// cards, the OG image alt text, the sitemap, and the plain-text renderer. Add a page by adding an entry.
export type NavEntry = {
  path: string;
  /** Header label. */
  label: string;
  /** <title>, <h1>, and the OG card headline. */
  title: string;
  /** Meta description, page subtitle, OG card body. */
  description: string;
  changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority?: number;
};

export const homeEntry: NavEntry = {
  path: '/',
  label: 'home',
  title: siteName,
  description: siteDescription,
  changeFrequency: 'monthly',
  priority: 1,
};

// Pages that appear in the header, in order.
export const navEntries: readonly NavEntry[] = [
  {
    path: '/about',
    label: 'about',
    title: 'About',
    description: 'Who I am and what I work on.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/contact',
    label: 'contact',
    title: 'Contact',
    description: 'How to get in touch.',
    changeFrequency: 'yearly',
    priority: 0.5,
  },
];

export const allEntries: readonly NavEntry[] = [homeEntry, ...navEntries];

export function navEntry(path: string): NavEntry {
  const entry = allEntries.find(e => e.path === path);
  if (!entry) throw new Error(`no nav entry for ${path}`);
  return entry;
}

// Page <title>, description, canonical, and the og/twitter cards, all from the entry.
export function navMetadata(entry: NavEntry): Metadata {
  const card = { title: `${entry.title} — ${siteName}`, description: entry.description };
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: entry.path },
    openGraph: { type: 'website', siteName, url: entry.path, locale: siteLocale, ...card },
    twitter: { card: 'summary_large_image', ...card },
  };
}

export const navAlt = (entry: NavEntry) => `${entry.title} — ${siteName}`;
