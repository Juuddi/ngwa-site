import Link from 'next/link';
import { PageShell } from '@/components/page-shell';
import { Button } from '@/components/ui/button';
import { navEntries } from '@/lib/nav';
import { siteDescription, siteName } from '@/lib/site';

// The root layout already carries the home metadata, so this page exports none.
export default function HomePage() {
  return (
    <PageShell className="justify-center py-20">
      <div className="flex flex-col gap-6">
        <h1 className="text-5xl font-semibold tracking-tight">{siteName}</h1>
        <p className="max-w-prose text-lg text-muted-foreground">{siteDescription}</p>
        <div className="flex flex-wrap items-center gap-3">
          {navEntries.map((entry, i) => (
            <Button
              key={entry.path}
              variant={i === 0 ? 'default' : 'outline'}
              render={<Link href={entry.path} />}
              nativeButton={false}
            >
              {entry.title}
            </Button>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
