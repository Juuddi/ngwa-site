'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavEntry } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function NavLink({ entry }: { entry: NavEntry }) {
  const pathname = usePathname();
  const active = pathname === entry.path || pathname.startsWith(`${entry.path}/`);

  return (
    <Link
      href={entry.path}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'text-sm transition-colors hover:text-foreground',
        active ? 'text-foreground' : 'text-muted-foreground'
      )}
    >
      {entry.label}
    </Link>
  );
}
