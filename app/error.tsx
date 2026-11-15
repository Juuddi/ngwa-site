'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui/button';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageHero eyebrow="Something broke" title="We tripped on the trail.">
      <p className="max-w-xl text-lg text-cream/75">
        An unexpected error interrupted the page. You can retry, or head home.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button size="xl" onClick={reset}>
          Retry
        </Button>
        <Button size="xl" variant="onDark" render={<Link href="/" />} nativeButton={false}>
          Back home
        </Button>
      </div>
      {error.digest ? (
        <p className="font-mono text-xs text-cream/50">
          digest: <code>{error.digest}</code>
        </p>
      ) : null}
    </PageHero>
  );
}
