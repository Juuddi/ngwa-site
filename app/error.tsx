'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { PageHeading } from '@/components/page-heading';
import { PageShell } from '@/components/page-shell';
import { Button } from '@/components/ui/button';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

const entry = {
  title: 'Something broke',
  description: 'An unexpected error interrupted the page. You can retry, or head home.',
};

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <PageHeading entry={entry} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={reset}>Retry</Button>
        <Button variant="outline" render={<Link href="/" />} nativeButton={false}>
          Back home
        </Button>
      </div>
      {error.digest ? (
        <p className="text-xs text-muted-foreground">
          digest: <code className="font-mono">{error.digest}</code>
        </p>
      ) : null}
    </PageShell>
  );
}
