'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { donateEntry } from '@/lib/nav';

// The header button. It is Donate everywhere, except on pages whose brief asks for their own call to action
// to stay in view while scrolling: those jump to the form on that page.
const onPage: Record<string, { label: string; href: string }> = {
  '/donate': { label: donateEntry.label, href: '#give' },
  '/brand-partnerships': { label: 'Partner With Us', href: '#inquiry' },
};

export function HeaderCta() {
  const cta = onPage[usePathname()] ?? { label: donateEntry.label, href: donateEntry.path };
  return (
    <Button size="lg" className="px-5" render={<Link href={cta.href} />} nativeButton={false}>
      {cta.label}
    </Button>
  );
}
