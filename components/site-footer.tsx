import Image from 'next/image';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { donateEntry, isNavGroup, navEntry, navItems, type NavEntry, type NavGroup } from '@/lib/nav';
import { siteEmail, siteLinks, siteName } from '@/lib/site';

const linkClass = 'transition-colors hover:text-pink';
const privacyEntry = navEntry('/privacy');

// "Site" holds the top-level pages; each nav dropdown gets a column of its own.
const columns: readonly NavGroup[] = [
  { label: 'Site', entries: [...navItems.filter((item): item is NavEntry => !isNavGroup(item)), donateEntry] },
  ...navItems.filter(isNavGroup),
];

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-5 pt-24 pb-10 md:px-8 md:pt-32">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <p className="eyebrow text-pink">Every week · Every Wednesday</p>
            <h2 className="text-6xl leading-[0.95] md:text-8xl lg:text-9xl">
              Walk with <em>us!</em>
            </h2>
            <p className="max-w-md text-lg text-cream/75">We can&apos;t wait to meet you.</p>
          </div>
          <Button size="xl" render={<Link href="/walk-with-us" />} nativeButton={false}>
            Find the next walk →
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-cream/15 pt-12 md:grid-cols-[1fr_auto_auto_auto] md:gap-20">
          <Image
            src="/ngwa-logo.png"
            alt={siteName}
            width={128}
            height={128}
            className="col-span-2 size-28 rounded-full bg-white md:col-span-1 md:size-32"
          />
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-cream/50">Connect</p>
            <ul className="flex flex-col gap-2">
              {siteLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} rel="me noopener noreferrer" target="_blank" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${siteEmail}`} className={linkClass}>
                  Email
                </a>
              </li>
            </ul>
          </div>
          {columns.map(column => (
            <div key={column.label} className="flex flex-col gap-4">
              <p className="eyebrow text-cream/50">{column.label}</p>
              <ul className="flex flex-col gap-2">
                {column.entries.map(entry => (
                  <li key={entry.path}>
                    <Link href={entry.path} className={linkClass}>
                      {entry.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-widest text-cream/50 uppercase">
          <span>© 2026 {siteName} · Austin, TX · 501(c)(3) nonprofit</span>
          <div className="flex items-center gap-4">
            <Link href={privacyEntry.path} className={linkClass}>
              {privacyEntry.label}
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
