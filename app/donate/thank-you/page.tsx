import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui/button';

// Where Stripe returns donors after a completed gift. Deliberately not in lib/nav.ts: it stays out of the nav
// and the sitemap. TBD: fire the Google Ads conversion here once NGWA supplies the conversion ID.
export const metadata: Metadata = { title: 'Thank you', robots: { index: false } };

export default function DonateThankYouPage() {
  return (
    <PageHero eyebrow="Donation received" title="Thank you for showing up for them.">
      <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
        Your gift is helping build the foundation for 2027 and everything that comes after. A receipt is on its way to
        your inbox.
      </p>
      <div>
        <Button size="xl" render={<Link href="/walk-with-us" />} nativeButton={false}>
          Come walk with us
        </Button>
      </div>
    </PageHero>
  );
}
