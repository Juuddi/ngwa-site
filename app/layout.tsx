import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ThemeProvider } from '@/components/theme-provider';
import { palette } from '@/lib/palette';
import {
  siteAuthor,
  siteDescription,
  siteEmail,
  siteLanguage,
  siteLinks,
  siteLocale,
  siteName,
  siteUrl,
} from '@/lib/site';
import './globals.css';

// Hawkins is a licensed Fontspring webfont (regular only). Body text uses the Helvetica system stack, as the
// WordPress theme did. The CSS variables are mapped to Tailwind in app/globals.css; OG cards use lib/fonts/.
const hawkins = localFont({ src: './fonts/hawkins-regular.woff2', variable: '--font-hawkins', display: 'swap' });
const dmMono = localFont({
  src: './fonts/dm-mono-500.woff2',
  weight: '500',
  variable: '--font-dm-mono',
  display: 'swap',
});

// Unset (local dev, previews) means the script is not rendered at all. The Tag Manager container holds the
// Google Ads tag only; Analytics loads directly, so don't add a GA4 tag to the container or views count twice.
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s — ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteAuthor, url: siteUrl }],
  creator: siteAuthor,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  referrer: 'origin-when-cross-origin',
  openGraph: {
    type: 'website',
    siteName,
    title: siteName,
    description: siteDescription,
    url: '/',
    locale: siteLocale,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: palette.bgLight },
    { media: '(prefers-color-scheme: dark)', color: palette.bg },
  ],
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  '@id': `${siteUrl}#organization`,
  name: siteAuthor,
  url: siteUrl,
  logo: `${siteUrl}/ngwa-logo.png`,
  email: siteEmail,
  nonprofitStatus: 'Nonprofit501c3',
  address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' },
  ...(siteLinks.length > 0 && { sameAs: siteLinks.map(link => link.href) }),
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}#website`,
  url: siteUrl,
  name: siteName,
  description: siteDescription,
  publisher: { '@id': `${siteUrl}#organization` },
  inLanguage: siteLanguage,
};

// `<` is escaped so the JSON can never close the script tag.
const jsonLd = JSON.stringify([organizationJsonLd, websiteJsonLd]).replace(/</g, '\\u003c');

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // suppressHydrationWarning: next-themes sets the `dark` class on <html> before React hydrates.
    <html
      lang={siteLanguage}
      className={`${hawkins.variable} ${dmMono.variable} h-full antialiased`}
      // Smooth scrolling is for in-page anchors; this tells Next.js to switch it off during route changes.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <SiteHeader />
          <main className="flex flex-1 flex-col">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        {gaId && <GoogleAnalytics gaId={gaId} />}
        {gtmId && <GoogleTagManager gtmId={gtmId} />}
      </body>
    </html>
  );
}
