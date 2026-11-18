import { ArrowDownIcon, HeartIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { Section, SectionIntro } from '@/components/section';
import { SponsorForm } from '@/components/sponsor-form';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';

const page = navEntry('/brand-partnerships');

export const metadata: Metadata = navMetadata(page);

// Placeholder wordmarks, named as in the layout sketch. Swap each for the partner's real logo file once the
// client supplies them (and confirms the list).
const brands = ['Pepsi', 'Chewy', 'K18', 'The Farmer’s Dog', 'NOBULL'];

const ways = [
  {
    title: 'In-person activations',
    body: 'Set up at the start or finish of a Wednesday walk and meet our community face to face.',
  },
  {
    title: 'Product sampling',
    body: 'Put your product straight into walkers’ hands with handouts, sampling stations, or goodie bags.',
  },
  {
    title: 'Social content',
    body: 'Reach our 45k+ social community with collab posts, reels, and stories from the walk.',
  },
  {
    title: 'Sponsored walks',
    body: 'Make a walk yours: your brand hosts the night, from the welcome table to the group photo.',
  },
  {
    title: 'Giveaways',
    body: 'Give our walkers something to win, in person at a walk or online with our followers.',
  },
  {
    title: 'Something new',
    body: 'Have an idea we haven’t tried? Bring it. We love building a custom activation together.',
  },
];

const tones = ['bg-pink text-charcoal', 'bg-charcoal text-cream', 'bg-clay text-charcoal'];

// The band above bulges down into the one below, like the smile-shaped ribbons in the layout sketch. Place it
// first inside the lower band and pass the upper band's color as a `fill-*` class.
function Curve({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className={cn('-mt-px block h-12 w-full md:h-24', className)}
    >
      <path d="M0 0H1440Q720 320 0 0Z" />
    </svg>
  );
}

export default function BrandPartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Work with us"
        title={page.title}
        image={{ src: '/photos/donate-walkers.jpg', position: 'center 42%' }}
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
            Get your brand in front of thousands of Austin women, in person and online, through community activations at
            our weekly walks.
          </p>
          <div>
            <Button size="xl" render={<a href="#collaborate" />} nativeButton={false}>
              Collaborate <ArrowDownIcon />
            </Button>
          </div>
        </div>
      </PageHero>

      <section>
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-5 pt-20 pb-6 text-center md:px-8 lg:pt-28">
          <h2 className="flex flex-wrap items-center justify-center gap-x-4 text-5xl leading-[0.98] md:text-7xl">
            We
            <HeartIcon role="img" aria-label="love" className="size-[0.8em] fill-pink text-pink" />
            working with brands
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Our walkers show up every week, try what you bring, and tell their friends about it. That is 10,000+
            attendees over 200+ walks, and a 45k+ community following along online.
          </p>
        </div>
      </section>

      <section className="on-pink bg-pink text-charcoal">
        <Curve className="fill-background" />
        <ul className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 sm:grid-cols-3 md:px-8 lg:grid-cols-5 lg:divide-x-2 lg:divide-charcoal/25 lg:py-14">
          {brands.map(brand => (
            <li key={brand} className="flex items-center justify-center px-4 text-center last:max-sm:col-span-2">
              <span className="font-heading text-3xl leading-none md:text-4xl">{brand}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-charcoal text-cream">
        <Curve className="fill-pink" />
        <p className="eyebrow px-5 py-8 text-center md:py-10">Brands we’ve worked with</p>
      </section>

      <section className="scroll-mt-24">
        <Curve className="fill-charcoal" />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 pt-12 pb-20 md:px-8 lg:pt-16 lg:pb-28">
          <SectionIntro eyebrow="Partnership" title="Ways to work with us" className="mx-auto items-center text-center">
            <p>Every partnership is built around your goals. Here are a few places to start:</p>
          </SectionIntro>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((way, i) => (
              <li
                key={way.title}
                className={cn('flex min-h-64 flex-col justify-between gap-8 rounded-3xl p-6 md:p-8', tones[i % 3])}
              >
                <span className="font-mono text-xs tracking-[0.2em] uppercase opacity-70">0{i + 1}</span>
                <span className="flex flex-col gap-3">
                  <span className="font-heading text-3xl leading-tight md:text-4xl">{way.title}</span>
                  <span className="leading-relaxed opacity-80">{way.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="collaborate" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionIntro eyebrow="Collaborate" title="Let’s make something together">
          <p>Tell us about your brand and what you have in mind. We’ll get back to you with ideas and next steps.</p>
        </SectionIntro>
        <SponsorForm topic="Brand partnership inquiry" />
      </Section>
    </>
  );
}
