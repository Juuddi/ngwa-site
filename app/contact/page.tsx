import type { Metadata } from 'next';
import { PageHeading } from '@/components/page-heading';
import { PageShell } from '@/components/page-shell';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteLinks } from '@/lib/site';

const page = navEntry('/contact');

export const metadata: Metadata = navMetadata(page);

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeading entry={page} />
      <dl className="grid max-w-prose grid-cols-[6rem_1fr] gap-x-6 gap-y-3">
        <dt className="text-muted-foreground">email</dt>
        <dd>
          <a href={`mailto:${siteEmail}`} className="underline-offset-4 hover:underline">
            {siteEmail}
          </a>
        </dd>
        {siteLinks.map(link => (
          <div key={link.href} className="contents">
            <dt className="text-muted-foreground">{link.label}</dt>
            <dd>
              <a href={link.href} rel="me noopener noreferrer" className="underline-offset-4 hover:underline">
                {link.href.replace(/^https?:\/\//, '')}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
