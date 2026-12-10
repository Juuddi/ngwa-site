'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { donateEntry } from '@/lib/nav';

// A link to the page you are on does nothing, so on the Donate page the button scrolls back up to the form.
function scrollUpOnDonate() {
  if (window.location.pathname === donateEntry.path) window.scrollTo({ top: 0 });
}

// The header button: Donate, the same on every page.
export function HeaderCta() {
  return (
    <Button
      size="lg"
      className="px-5"
      render={<Link href={donateEntry.path} onClick={scrollUpOnDonate} />}
      nativeButton={false}
    >
      {donateEntry.label}
    </Button>
  );
}
