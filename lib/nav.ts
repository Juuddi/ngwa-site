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
  /** Set when the page opens on a light hero: the header then starts with dark type (see HeaderFrame). */
  heroTone?: 'light';
  /** Taken off the live site: the page returns 404 in production but still renders on previews and locally. */
  hidden?: boolean;
  /** Kept out of search engines and the sitemap, for pages reached only from a link we hand out (like a QR code). */
  noIndex?: boolean;
};

/** A header dropdown: a label that opens a list of pages. It is not a page itself. */
export type NavGroup = { label: string; entries: readonly NavEntry[] };

export type NavItem = NavEntry | NavGroup;

export const isNavGroup = (item: NavItem): item is NavGroup => 'entries' in item;

export const homeEntry: NavEntry = {
  path: '/',
  label: 'Home',
  title: siteName,
  description: siteDescription,
  changeFrequency: 'monthly',
  priority: 1,
};

// The navigation, in order: the header, the mobile menu, and the footer all render from this list. A NavGroup
// becomes a dropdown in the header, an indented list in the mobile menu, and its own column in the footer.
export const navItems: readonly NavItem[] = [
  homeEntry,
  {
    path: '/about',
    label: 'About Us',
    title: 'About us',
    description: 'How a simple weekly walk in Austin grew into a nonprofit community where no woman walks alone.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/walk-with-us',
    label: 'Walk With Us',
    title: 'Walk with us',
    description: 'Free walks every Wednesday at 6:30 pm in downtown Austin. Come as you are; most people come alone.',
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    label: 'Get Involved',
    entries: [
      {
        path: '/volunteer',
        label: 'Volunteer',
        title: 'Volunteer',
        description: 'Lead walks, plan events or tell our story. No Girl Walks Alone is run entirely by volunteers.',
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        path: '/brand-partnerships',
        label: 'Brand Partnerships',
        title: 'Brand partnerships',
        description:
          'Meet hundreds of women face to face. Partner with our weekly walks for sampling, activations and events.',
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        path: '/local-partnerships',
        label: 'Local Partnerships',
        title: 'Local partnerships',
        description: 'Ways for Austin businesses and nonprofits to partner with us and reach our walking community.',
        changeFrequency: 'monthly',
        priority: 0.7,
      },
    ],
  },
];

// The header CTA. Not in the nav list, but a full page with its own metadata and OG card.
export const donateEntry: NavEntry = {
  path: '/donate',
  label: 'Donate',
  title: 'Donate',
  description: 'Help us keep walking. Every gift keeps our walks free for every woman who needs them.',
  changeFrequency: 'monthly',
  priority: 0.8,
  heroTone: 'light',
};

// Unlisted pages: live at their URLs (and in the sitemap) but deliberately not linked from the header or footer.
// /events, /upcoming-walks and /journal are not linked from other pages either, matching the WordPress site;
// /upcoming-walks is the Instagram link-in-bio page. /local-guide is reached from the card on the home page.
// TBD (client): whether /local-guide gets a header or footer link.
export const unlistedEntries: readonly NavEntry[] = [
  {
    // The landing page for our own walkers; Instagram stories and email link here.
    path: '/support',
    label: 'Support',
    title: 'Three ways to help',
    description:
      'What started as a simple walk has grown into something so much bigger. See what’s next for No Girl Walks Alone and how to be part of it.',
    changeFrequency: 'monthly',
    priority: 0.7,
  },
  {
    // The landing page for the handwritten donor mail campaign; the card's QR code points here.
    path: '/welcome',
    label: 'Welcome',
    title: 'We’re so glad you’re here',
    description:
      'No Girl Walks Alone is a free weekly walk where women in Austin meet and make friends. See where we are and how to be part of what’s next.',
    heroTone: 'light',
    noIndex: true,
  },
  {
    path: '/local-guide',
    label: 'Local Guide',
    title: 'Austin Local Guide',
    description: 'Our welcome to Austin: the parks, coffee shops, markets and music we love, picked by our walkers.',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/events',
    label: 'Events',
    title: 'Education walks',
    description: 'Guest speaker walks on women’s health, safety, and mental wellbeing, on our usual Wednesday route.',
    changeFrequency: 'monthly',
    priority: 0.6,
    hidden: true,
  },
  {
    path: '/upcoming-walks',
    label: 'Upcoming walks',
    title: 'Upcoming walks',
    description: 'The next No Girl Walks Alone walks, with RSVP links. Please RSVP so we can plan for the group.',
    changeFrequency: 'weekly',
    priority: 0.8,
    hidden: true,
  },
  {
    path: '/journal',
    label: 'Journal',
    title: 'Journal',
    description: 'Walk recaps and notes from the No Girl Walks Alone community.',
    changeFrequency: 'monthly',
    priority: 0.5,
    hidden: true,
  },
  {
    // Linked from the footer's bottom line, beside the copyright notice.
    path: '/privacy',
    label: 'Privacy Policy',
    title: 'Privacy policy',
    description: 'What we collect when you visit, donate or walk with us, how we use it, and the choices you have.',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
];

// Every page linked from the site's navigation.
export const listedEntries: readonly NavEntry[] = [
  ...navItems.flatMap(item => (isNavGroup(item) ? item.entries : [item])),
  donateEntry,
];

export const allEntries: readonly NavEntry[] = [...listedEntries, ...unlistedEntries];

/** True when the entry is hidden and this is the live site, so the page should 404. */
export function isHidden(entry: NavEntry): boolean {
  return Boolean(entry.hidden) && process.env.VERCEL_ENV === 'production';
}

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
    ...(entry.noIndex && { robots: { index: false, follow: false } }),
  };
}

export const navAlt = (entry: NavEntry) => `${entry.title} — ${siteName}`;
