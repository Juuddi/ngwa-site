'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavEntry } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function NavLink({ entry, className }: { entry: NavEntry; className?: string }) {
  const pathname = usePathname();
  const active = pathname === entry.path || pathname.startsWith(`${entry.path}/`);

  return (
    <Link
      href={entry.path}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'text-[0.95rem] font-medium underline-offset-[6px] transition-colors hover:text-pink',
        active && 'underline decoration-pink decoration-2',
        className
      )}
    >
      {entry.label}
    </Link>
  );
}
