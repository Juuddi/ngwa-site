import Image from 'next/image';
import Link from 'next/link';
import { HeaderFrame } from '@/components/header-frame';
import { MobileMenu } from '@/components/mobile-menu';
import { NavLink } from '@/components/nav-link';
import { Button } from '@/components/ui/button';
import { donateEntry, navEntries } from '@/lib/nav';
import { siteName } from '@/lib/site';

// Every page opens on a dark band, so the header starts transparent with cream type and turns into a frosted
// cream bar once the page scrolls (see HeaderFrame).
export function SiteHeader() {
  return (
    <HeaderFrame>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={`${siteName} home`}>
          <Image
            src="/ngwa-logo.png"
            alt=""
            width={56}
            height={56}
            priority
            className="size-12 rounded-full bg-white transition-transform duration-700 hover:rotate-[360deg] md:size-14"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navEntries.map(entry => (
            <NavLink key={entry.path} entry={entry} />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button size="lg" className="px-5" render={<Link href={donateEntry.path} />} nativeButton={false}>
            {donateEntry.label}
          </Button>
          <MobileMenu />
        </div>
      </div>
    </HeaderFrame>
  );
}
