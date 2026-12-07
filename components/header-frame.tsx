'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { allEntries } from '@/lib/nav';
import { cn } from '@/lib/utils';

// Owns the scroll state so the header content can stay a server component. `data-scrolled` drives the
// in-header colors via the `group-data-[scrolled]/header` variant.
//
// Pages that open on a light hero (`heroTone: 'light'` in lib/nav.ts) start with dark type and no dark fade.
// That is read from the current route, not from the page's DOM: Next keeps pages you navigate away from in the
// document (hidden), so a CSS rule that looks for a light hero keeps matching after you leave.
export function HeaderFrame({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const lightHero = allEntries.find(e => e.path === pathname)?.heroTone === 'light';

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header
      data-scrolled={scrolled || undefined}
      className={cn(
        // The bar fades in on scroll, but the type color switches at once: a color transition here restarts in every
        // child that has its own, so links, the dropdown and its chevron would each finish at a different time.
        'group/header fixed inset-x-0 top-0 z-40 text-cream transition-[background-color,box-shadow] duration-300',
        scrolled
          ? 'bg-background/85 text-foreground shadow-[0_1px_0_var(--border)] backdrop-blur-md'
          : lightHero
            ? 'text-charcoal'
            : 'bg-gradient-to-b from-charcoal/60 to-transparent'
      )}
    >
      {children}
    </header>
  );
}
