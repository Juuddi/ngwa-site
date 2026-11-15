import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: '404',
  description: 'That page does not exist. It may have moved, or the link may be wrong.',
};

export default function NotFound() {
  return (
    <PageHero eyebrow="404 · Off the trail" title="Looks like you took a wrong turn.">
      <p className="max-w-xl text-lg text-cream/75">
        That page doesn&apos;t exist. It may have moved when we rebuilt the site.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button size="xl" render={<Link href="/" />} nativeButton={false}>
          Back home
        </Button>
        <Button size="xl" variant="onDark" render={<Link href="/walk-with-us" />} nativeButton={false}>
          Find a walk
        </Button>
      </div>
    </PageHero>
  );
}
