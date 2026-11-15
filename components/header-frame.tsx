'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

// Owns the scroll state so the header content can stay a server component. `data-scrolled` drives the
// in-header colors via the `group-data-[scrolled]/header` variant.
export function HeaderFrame({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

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
        'group/header fixed inset-x-0 top-0 z-40 text-cream transition-[background-color,color,box-shadow] duration-300',
        scrolled
          ? 'bg-background/85 text-foreground shadow-[0_1px_0_var(--border)] backdrop-blur-md'
          : 'bg-gradient-to-b from-charcoal/60 to-transparent'
      )}
    >
      {children}
    </header>
  );
}
