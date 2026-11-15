import Link from 'next/link';
import { NavLink } from '@/components/nav-link';
import { ThemeToggle } from '@/components/theme-toggle';
import { navEntries } from '@/lib/nav';
import { siteName } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-6 px-6 py-5">
      <Link href="/" className="text-sm font-medium transition-colors hover:text-foreground">
        {siteName}
      </Link>
      <nav aria-label="Main" className="flex items-center gap-5">
        {navEntries.map(entry => (
          <NavLink key={entry.path} entry={entry} />
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
