import { ArrowUpRightIcon, MapPinIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Faq } from '@/components/faq';
import { PageHero } from '@/components/page-hero';
import { Section, SectionIntro } from '@/components/section';
import { SweatpalsEvents } from '@/components/sweatpals-events';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteName, siteUrl } from '@/lib/site';
import { parking, routes, sweatpalsUrl, walkFaq, weeklyWalk } from '@/lib/walks';

const page = navEntry('/walk-with-us');

export const metadata: Metadata = navMetadata(page);

const facts = [
  { label: 'When', value: `${weeklyWalk.day}s`, note: `Gather ${weeklyWalk.time}, walk ${weeklyWalk.startsWalking}` },
  { label: 'Where', value: 'Mañana Coffee', note: weeklyWalk.spot.address },
  { label: 'How far', value: weeklyWalk.distance, note: 'Lady Bird Lake loop' },
  { label: 'How fast', value: 'Chatty', note: weeklyWalk.pace },
] as const;

// A recurring free event, so search engines can show the weekly walk.
const eventJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: `${siteName} weekly walk`,
  description: page.description,
  eventSchedule: {
    '@type': 'Schedule',
    repeatFrequency: 'P1W',
    byDay: 'https://schema.org/Wednesday',
    startTime: '18:30',
  },
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  isAccessibleForFree: true,
  location: {
    '@type': 'Place',
    name: 'Mañana Coffee (downtown)',
    address: {
      '@type': 'PostalAddress',
      streetAddress: weeklyWalk.spot.address,
      addressLocality: weeklyWalk.spot.locality,
      addressRegion: weeklyWalk.spot.region,
      addressCountry: 'US',
    },
  },
  organizer: { '@id': `${siteUrl}#organization` },
  url: `${siteUrl}${page.path}`,
}).replace(/</g, '\\u003c');

function RsvpButton({ variant }: { variant?: 'onDark' | 'onPink' }) {
  return (
    <Button
      size="xl"
      variant={variant ?? 'default'}
      render={<a href={sweatpalsUrl} target="_blank" rel="noopener noreferrer" />}
      nativeButton={false}
    >
      RSVP on Sweatpals <ArrowUpRightIcon />
    </Button>
  );
}

export default function WalkWithUsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: eventJsonLd }} />

      <PageHero
        eyebrow="Rain or shine"
        title={page.title}
        image={{ src: '/photos/hero-walk.jpg', position: 'center 65%' }}
      >
        <p className="max-w-3xl font-heading text-3xl leading-tight md:text-4xl">
          We walk every <em>Wednesday</em> at 6:30 pm.
        </p>
        <p className="max-w-xl text-lg text-cream/75">
          Come as you are. Most people come alone — we can&apos;t wait to meet you.
        </p>
        <div className="flex flex-wrap gap-3">
          <RsvpButton />
        </div>
      </PageHero>

      {/* Quick facts. */}
      <section className="on-pink bg-pink text-charcoal">
        <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 md:px-8 lg:grid-cols-4">
          {facts.map(f => (
            <div key={f.label} className="flex flex-col gap-2 border-t-2 border-charcoal/80 pt-4">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="font-heading text-3xl leading-none md:text-4xl">{f.value}</dd>
              <dd className="text-sm">{f.note}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Upcoming walks (embedded from Sweatpals), then the meeting spot. */}
      <Section innerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div id="upcoming" className="flex scroll-mt-24 flex-col gap-10 lg:col-span-2">
          <SectionIntro eyebrow="RSVP" title="Upcoming walks" />
          <SweatpalsEvents />
        </div>
        <a
          href={weeklyWalk.spot.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[2rem] bg-charcoal p-8 text-cream"
        >
          {/* Stylized street grid with a pin, standing in for a map embed. */}
          <svg aria-hidden viewBox="0 0 400 300" className="absolute inset-0 size-full opacity-30" fill="none">
            <path d="M0 210 C120 180 220 250 400 200" stroke="var(--color-pink)" strokeWidth="18" strokeOpacity=".5" />
            {[40, 110, 180, 250, 320].map(x => (
              <path key={x} d={`M${x} 0 L${x - 30} 300`} stroke="currentColor" strokeWidth="2" />
            ))}
            {[50, 120].map(y => (
              <path key={y} d={`M0 ${y} L400 ${y + 20}`} stroke="currentColor" strokeWidth="2" />
            ))}
          </svg>
          <MapPinIcon className="absolute top-[30%] left-1/2 size-14 -translate-x-1/2 fill-pink text-charcoal transition-transform duration-300 group-hover:-translate-y-2" />
          <span className="relative flex items-end justify-between gap-4">
            <span className="flex flex-col gap-1">
              <span className="eyebrow text-pink">Get directions</span>
              <span className="font-heading text-2xl">{weeklyWalk.spot.address}</span>
            </span>
            <ArrowUpRightIcon className="size-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </a>
        <SectionIntro eyebrow="Meeting spot" title={weeklyWalk.spot.name}>
          <p>
            {weeklyWalk.spot.address} ·{' '}
            <a
              href={weeklyWalk.spot.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-pink decoration-2 underline-offset-4"
            >
              mananaaustin.com
            </a>
          </p>
          <p>
            We gather on the right side of the building (facing the front doors) and start walking around 6:45 pm.{' '}
            <strong className="font-semibold text-berry dark:text-pink">Try to arrive early</strong> — 6:30 is peak
            traffic. There are multiple Mañana Coffee locations in Austin — be careful not to go to the wrong one.
          </p>
        </SectionIntro>
      </Section>

      {/* Parking. */}
      <Section className="bg-muted">
        <SectionIntro eyebrow="Getting there" title="Where to park" />
        <div className="grid gap-4 md:grid-cols-3">
          {parking.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-6 overflow-hidden rounded-3xl border border-border bg-card pb-7 transition-colors hover:border-pink"
            >
              <span className="relative aspect-[3/2] overflow-hidden bg-clay">
                <Image
                  src={p.photo}
                  alt={p.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex items-start justify-between px-7 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                P{i + 1}
                <ArrowUpRightIcon className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink" />
              </span>
              <span className="flex flex-col gap-3 px-7">
                <span className="font-heading text-3xl">{p.name}</span>
                <span className="text-muted-foreground">{p.detail}</span>
                <span className="font-semibold underline decoration-pink decoration-2 underline-offset-4">
                  {p.address}
                </span>
              </span>
            </a>
          ))}
        </div>
        <p className="eyebrow text-berry dark:text-pink">
          Please don&apos;t park in the EV charging spots along Electric Drive.
        </p>
      </Section>

      {/* Route. */}
      <Section>
        <SectionIntro
          eyebrow="The route"
          title={
            <>
              About two miles, <em>two</em> seasons
            </>
          }
        >
          <p>
            Our meeting spot stays the same year-round; the route shifts slightly with the seasons. We walk the Ann &
            Roy Butler Hike-and-Bike Trail, maintained by{' '}
            <a
              href="https://thetrailconservancy.org/visit-the-trail/maps-parking/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-pink decoration-2 underline-offset-4"
            >
              The Trail Conservancy
            </a>
            .
          </p>
        </SectionIntro>
        <div className="grid gap-6 md:grid-cols-2">
          {routes.map((route, r) => (
            <div
              key={route.season}
              className={r === 0 ? 'rounded-3xl bg-clay p-8 text-charcoal' : 'rounded-3xl bg-charcoal p-8 text-cream'}
            >
              <p className="eyebrow mb-6">{route.season}</p>
              <ol className="relative flex flex-col gap-5 border-l-2 border-dashed border-pink pl-7">
                {route.steps.map((step, i) => (
                  <li key={step} className="relative font-heading text-xl leading-tight">
                    <span
                      aria-hidden
                      className="absolute top-0.5 -left-[2.3rem] flex size-5 items-center justify-center rounded-full bg-pink font-mono text-[0.6rem] text-charcoal"
                    >
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      {/* RSVP. */}
      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-5 py-24 md:px-8 lg:py-32">
          <p className="eyebrow">Planning to join us?</p>
          <h2 className="text-6xl leading-[0.95] md:text-8xl">Please RSVP.</h2>
          <p className="max-w-2xl text-lg leading-relaxed">
            Your RSVP helps us plan for the right size group and keep every walk flowing smoothly. All of our upcoming
            walks and special events are listed on our Sweatpals page.
          </p>
          <RsvpButton variant="onPink" />
        </div>
      </section>

      {/* FAQ. */}
      <Section id="faq" innerClassName="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionIntro eyebrow="Walk FAQ" title="Good questions">
          <p>
            Didn&apos;t see your question answered?{' '}
            <a
              href={`mailto:${siteEmail}`}
              className="text-foreground underline decoration-pink decoration-2 underline-offset-4"
            >
              Please contact us
            </a>{' '}
            with your question! Looking to volunteer? Check out our{' '}
            <Link
              href="/volunteer"
              className="text-foreground underline decoration-pink decoration-2 underline-offset-4"
            >
              Volunteer page
            </Link>
            .
          </p>
        </SectionIntro>
        <Faq items={walkFaq} />
      </Section>
    </>
  );
}
