import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeading } from '@/components/page-heading';
import { PageShell } from '@/components/page-shell';
import { Button } from '@/components/ui/button';

const entry = { title: '404', description: 'That page does not exist. It may have moved, or the link may be wrong.' };

export const metadata: Metadata = { title: entry.title, description: entry.description };

export default function NotFound() {
  return (
    <PageShell>
      <PageHeading entry={entry} />
      <div>
        <Button render={<Link href="/" />} nativeButton={false}>
          Back home
        </Button>
      </div>
    </PageShell>
  );
}
