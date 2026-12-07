'use client';

import { MenuIcon, XIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { donateEntry, isNavGroup, navItems, type NavEntry } from '@/lib/nav';
import { siteLinks } from '@/lib/site';
import { cn } from '@/lib/utils';

// Full-screen pink sheet below `lg`. Closes on link click and on Escape, and locks page scroll while open.
// Portaled to <body> because the header's backdrop-filter would otherwise contain a fixed child.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const link = (entry: NavEntry, className: string) => (
    <Link
      key={entry.path}
      href={entry.path}
      aria-current={pathname === entry.path ? 'page' : undefined}
      onClick={() => setOpen(false)}
      className={cn(className, 'aria-[current=page]:underline')}
    >
      {entry.label}
    </Link>
  );

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="transition-none hover:bg-transparent hover:text-current"
      >
        <MenuIcon className="size-6" />
      </Button>
      {open
        ? createPortal(
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="on-pink fixed inset-0 z-50 flex flex-col justify-between gap-10 overflow-y-auto bg-pink px-6 pt-28 pb-10 text-charcoal md:px-8 md:pt-36 md:pb-14 animate-in fade-in slide-in-from-top-4 duration-300"
            >
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Close menu"
                autoFocus
                onClick={() => setOpen(false)}
                className="absolute top-5 right-5 hover:bg-transparent md:right-8 hover:text-current"
              >
                <XIcon className="size-6" />
              </Button>
              <nav aria-label="Mobile" className="flex flex-col gap-2">
                {navItems.map(item =>
                  isNavGroup(item) ? (
                    <div key={item.label} className="flex flex-col gap-3">
                      <p className="font-heading text-5xl leading-tight md:text-7xl">{item.label}</p>
                      <ul className="flex flex-col gap-2 border-l-2 border-charcoal/30 pl-5">
                        {item.entries.map(entry => (
                          <li key={entry.path}>{link(entry, 'text-xl font-medium md:text-2xl')}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    link(item, 'font-heading text-5xl leading-tight md:text-7xl')
                  )
                )}
              </nav>
              <div className="flex flex-col gap-8">
                <Button
                  size="xl"
                  variant="onPink"
                  className="w-full md:w-auto md:self-start md:px-12"
                  render={<Link href={donateEntry.path} onClick={() => setOpen(false)} />}
                  nativeButton={false}
                >
                  {donateEntry.label}
                </Button>
                <ul className="flex gap-6 font-mono text-sm tracking-widest uppercase">
                  {siteLinks.map(link => (
                    <li key={link.href}>
                      <a href={link.href} rel="noopener noreferrer" target="_blank">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
