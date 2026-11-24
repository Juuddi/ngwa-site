import { ArrowDownIcon, ArrowUpRightIcon } from 'lucide-react';
import Link from 'next/link';
import { ShareSpotForm } from '@/components/local-forms';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type GuideListing, guideSections, season } from '@/lib/local-guide';
import { cn } from '@/lib/utils';

// One listing. `featured` is the paid Local Guide placement: it must look different from the free listings, so
// it gets a badge, a pink ring, and the full row. Nothing uses it yet.
function ListingCard({ listing }: { listing: GuideListing }) {
  return (
    <li
      className={cn(
        'flex gap-5 rounded-3xl bg-card p-5 ring-1 ring-border md:p-6',
        listing.featured && 'ring-2 ring-pink md:col-span-2 md:p-8'
      )}
    >
      {listing.photo && (
        <Photo
          src={listing.photo}
          alt=""
          sizes="8rem"
          className={cn('size-20 shrink-0 rounded-2xl md:size-24', listing.featured && 'md:size-32')}
        />
      )}
      <div className="flex flex-col items-start gap-2">
        {listing.featured && <Badge>Featured Partner</Badge>}
        <p className="eyebrow text-berry dark:text-pink">{listing.label}</p>
        <h4 className={cn('text-2xl leading-tight', listing.featured && 'md:text-4xl')}>{listing.name}</h4>
        <p className="leading-relaxed text-muted-foreground">{listing.body}</p>
        {listing.note && <p className="text-sm font-medium">{listing.note}</p>}
        {listing.link && (
          <a
            href={listing.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold underline decoration-2 underline-offset-4"
          >
            {listing.link.label} <ArrowUpRightIcon className="size-4" />
          </a>
        )}
      </div>
    </li>
  );
}

// The Austin Local Guide: the community-facing half of the Local Partnerships page, from its own brief.
export function LocalGuide() {
  return (
    <>
      <Section id="guide" className="on-pink bg-pink text-charcoal" innerClassName="gap-8">
        <p className="eyebrow">Our Austin Local Guide</p>
        <h2 className="max-w-4xl text-5xl leading-[0.95] md:text-8xl">
          Welcome to Austin. We&apos;re so glad you&apos;re here.
        </h2>
        <p className="max-w-2xl text-xl leading-relaxed">
          Whether you moved here yesterday or you&apos;ve called Austin home for years, this is{' '}
          <strong>our love letter to the city</strong>: the places, rituals and people that make Austin feel like home.
        </p>
        <div>
          <Button size="xl" variant="onPink" render={<a href="#essentials" />} nativeButton={false}>
            Start exploring <ArrowDownIcon />
          </Button>
        </div>
      </Section>

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="Why we made this guide" title="A walk is one hour of your week." />
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Every week, we meet women who say,{' '}
            <strong className="text-foreground">&ldquo;I just moved here and I don&apos;t know anyone.&rdquo;</strong>{' '}
            Our walks are a great place to start. But a walk is one hour of your week.{' '}
            <strong className="text-foreground">What about the rest of it?</strong>
          </p>
          <p>
            Once you&apos;ve made new friends, you need somewhere to take them. So we asked our walk leaders and the
            people who love this city most to share their favorite spots.{' '}
            <strong className="text-foreground">
              These are the places we actually go, recommended by women who live here.
            </strong>
          </p>
          <p className="font-heading text-2xl leading-snug text-foreground md:text-3xl">
            Get your steps in. Meet your people. Then go explore Austin together.
          </p>
        </div>
      </Section>

      <Section className="bg-charcoal text-cream" innerClassName="gap-6">
        <p className="eyebrow text-pink">{season.eyebrow}</p>
        <h3 className="text-5xl leading-[0.98] md:text-7xl">{season.title}</h3>
        <p className="max-w-3xl text-lg leading-relaxed text-cream/75">{season.body}</p>
        {season.details && <p className="font-semibold">{season.details}</p>}
      </Section>

      {guideSections.map((section, i) => (
        <Section key={section.id} id={section.id} className={cn(i % 2 === 1 && 'bg-muted')}>
          <div className="flex max-w-3xl flex-col gap-4">
            <h3 className="text-5xl leading-[0.98] md:text-6xl">{section.title}</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">{section.intro}</p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {[...section.listings]
              .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
              .map(listing => (
                <ListingCard key={listing.name} listing={listing} />
              ))}
          </ul>
        </Section>
      ))}

      <Section id="share-a-spot" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionIntro eyebrow="Share your favorite spot" title="Got a local favorite? Tell us!">
          <p>
            This guide is built by our community. If there&apos;s a spot you love and think every Austin newcomer should
            know about, share it with us. <strong className="text-foreground">It might end up on this page.</strong>
          </p>
        </SectionIntro>
        <ShareSpotForm />
      </Section>

      <Section className="bg-charcoal text-cream" innerClassName="gap-6">
        <h3 className="max-w-4xl text-5xl leading-[0.98] md:text-7xl">
          New to Austin? Your first friend is one walk away.
        </h3>
        <p className="max-w-2xl text-lg leading-relaxed text-cream/75">
          Join us <strong className="text-cream">any Wednesday</strong>. It&apos;s free, there&apos;s no sign-up
          pressure and everyone is welcome. Come as you are.
        </p>
        <div>
          <Button size="xl" render={<Link href="/walk-with-us" />} nativeButton={false}>
            Find this week&apos;s walk
          </Button>
        </div>
        <p className="text-cream/75">
          <strong className="text-cream">Are you a local business?</strong> Learn how to get featured in our Local Guide
          and monthly newsletter.{' '}
          <a href="#ways" className="text-cream underline decoration-2 underline-offset-4">
            Explore Local Partnerships →
          </a>
        </p>
      </Section>
    </>
  );
}
