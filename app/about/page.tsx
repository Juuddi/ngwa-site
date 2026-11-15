import type { Metadata } from 'next';
import { PageHeading } from '@/components/page-heading';
import { PageShell } from '@/components/page-shell';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteAuthor } from '@/lib/site';

const page = navEntry('/about');

export const metadata: Metadata = navMetadata(page);

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeading entry={page} />
      <div className="flex max-w-prose flex-col gap-4 leading-relaxed">
        <p>
          Hi, I&apos;m {siteAuthor}. This page is a placeholder. Replace it with a few paragraphs about who you are and
          what you spend your time on.
        </p>
      </div>
    </PageShell>
  );
}
