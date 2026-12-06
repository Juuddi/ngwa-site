import {
  ArrowUpRightIcon,
  CheckIcon,
  HeartIcon,
  MapPinIcon,
  SparkleIcon,
  SquareParkingIcon,
  ZapIcon,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Faq } from '@/components/faq';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { RainCarousel } from '@/components/rain-carousel';
import { Section, SectionIntro } from '@/components/section';
import { SweatpalsEvents } from '@/components/sweatpals-events';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteName, siteUrl } from '@/lib/site';
import { parking, routes, walkFaq, walkSteps, weeklyWalk } from '@/lib/walks';

const page = navEntry('/walk-with-us');

export const metadata: Metadata = navMetadata(page);

const facts = [
  { label: 'Who', value: 'You!', note: 'Women in Austin looking to connect and move their bodies' },
  { label: 'What', value: '~2 mile walk', note: `${weeklyWalk.pace} around Lady Bird Lake` },
  { label: 'When', value: `${weeklyWalk.day}s`, note: `Gather ${weeklyWalk.time}, walk ${weeklyWalk.startsWalking}` },
  { label: 'Where', value: 'Mattina Coffee', note: `${weeklyWalk.spot.address}, downtown` },
] as const;

const rsvpNotes = [
  { icon: CheckIcon, title: 'RSVP required', text: 'Grab your spot below so we know you’re coming.' },
  { icon: HeartIcon, title: 'Always free', text: 'Our walks are free and always will be.' },
  {
    icon: SparkleIcon,
    title: 'Donations optional',
    text: 'Want to support our mission? Add a donation when you RSVP.',
  },
] as const;

const linkClass = 'text-foreground underline decoration-pink decoration-2 underline-offset-4';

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
    name: 'Mattina Coffee + Wine',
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

// The question that lands in our Instagram DMs most, drawn as the message thread. Static on purpose.
function RainDm() {
  return (
    <figure className="flex flex-col gap-2 rounded-3xl border border-black/10 bg-white p-4 pt-5 font-sans text-black shadow-[0_20px_50px_-30px_rgb(43_37_32/0.55)]">
      <p className="ml-9 text-xs text-neutral-500">Replied to your story</p>
      <div className="relative ml-9 aspect-[264/468] w-24 overflow-hidden rounded-xl">
        <Image src="/photos/walk-dm-story.jpg" alt="" fill sizes="96px" className="object-cover" />
      </div>
      <div className="flex items-end gap-2">
        <span aria-hidden className="size-7 shrink-0 rounded-full bg-neutral-300" />
        <p className="max-w-[80%] rounded-[1.2rem] bg-neutral-100 px-4 py-2.5 leading-snug">
          <span className="sr-only">A walker asks: </span>Is it still happening with the potential rain?
        </p>
      </div>
      <div className="flex justify-end">
        <p className="rounded-[1.2rem] bg-[#3d5afe] px-4 py-2.5 text-lg leading-snug text-white">
          <span className="sr-only">We reply: </span>Yes !!
        </p>
      </div>
    </figure>
  );
}

export default function WalkWithUsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: eventJsonLd }} />

      {/* No RSVP button up here: this page is the Instagram link-in-bio, and people should read before they leave.
          The arbitrary variants tighten the hero's bottom padding now that the button is gone. */}
      <PageHero
        eyebrow="Rain or shine"
        title={page.title}
        image={{ src: '/photos/hero-walk.jpg', position: 'center 65%' }}
        className="[&>div:last-child]:pb-10 md:[&>div:last-child]:pb-12"
      >
        <p className="max-w-3xl font-heading text-3xl leading-tight md:text-4xl">
          We walk every <em>Wednesday</em> at 6:30 pm.
        </p>
        <p className="max-w-xl text-lg text-cream/75">Come as you are. Most come alone.</p>
      </PageHero>

      {/* Quick facts. */}
      <section className="on-pink bg-pink text-charcoal">
        <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 pt-10 pb-11 md:px-8 lg:grid-cols-4">
          {facts.map(f => (
            <div key={f.label} className="flex flex-col gap-2 border-t-2 border-charcoal/80 pt-4">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="font-heading text-3xl leading-none md:text-4xl">{f.value}</dd>
              <dd className="max-w-[17rem] text-sm">{f.note}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Upcoming walks (embedded from Sweatpals), then the meeting spot. */}
      <Section innerClassName="grid items-center gap-12 pt-14 lg:grid-cols-2 lg:gap-20 lg:pt-14">
        <div id="upcoming" className="flex scroll-mt-24 flex-col gap-7 lg:col-span-2">
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <SectionIntro eyebrow="RSVP" title="Upcoming walks">
              <p className="text-xl font-semibold text-foreground">
                We ask that everyone please RSVP so we can plan accordingly and create the best experience possible!
              </p>
            </SectionIntro>
            <ul className="grid gap-3.5 sm:grid-cols-3 lg:py-6">
              {rsvpNotes.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex flex-col gap-2.5 rounded-[1.25rem] border border-pink/35 bg-pink/10 px-5 py-6"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-pink text-charcoal">
                    <Icon aria-hidden className="size-4.5" />
                  </span>
                  <span className="font-heading text-xl leading-tight">{title}</span>
                  <span className="text-sm leading-normal text-muted-foreground">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <SweatpalsEvents />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-clay shadow-[0_24px_60px_-34px_rgb(43_37_32/0.6)]">
          <iframe
            src={weeklyWalk.spot.embedUrl}
            title={`Map of the meeting spot at Mattina Coffee, ${weeklyWalk.spot.address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
          <a
            href={weeklyWalk.spot.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-x-4 bottom-10 flex items-center gap-3 rounded-2xl bg-charcoal px-4 py-3.5 text-cream shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] transition-colors hover:bg-berry sm:right-auto"
          >
            <MapPinIcon aria-hidden className="size-6 shrink-0 text-pink" />
            <span className="flex flex-1 flex-col gap-1">
              <span className="eyebrow text-pink">Get directions</span>
              <span className="font-heading text-lg leading-tight">
                {weeklyWalk.spot.address} {weeklyWalk.spot.unit}
              </span>
            </span>
            <ArrowUpRightIcon aria-hidden className="size-5 shrink-0" />
          </a>
        </div>
        <SectionIntro eyebrow="Meeting spot" title={weeklyWalk.spot.name}>
          <p>
            {weeklyWalk.spot.address} {weeklyWalk.spot.unit} ·{' '}
            <a href={weeklyWalk.spot.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
              mattinaatx.com
            </a>
          </p>
          <p>
            We gather on the right side of the building (facing the front doors) and start walking around 6:45 pm.{' '}
            <strong className="font-semibold text-berry dark:text-pink">Try to arrive early</strong>, as 6:30 is peak
            traffic.
          </p>
          <p className="rounded-lg border-l-4 border-pink bg-pink/10 px-4 py-3 text-base">
            <span aria-hidden>☕ </span>
            <strong className="text-foreground">Same spot, new name.</strong> Mañana Coffee is now Mattina, a coffee +
            wine bar open daily 7 am–7 pm. Grab a drink before or after the walk!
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
        <div className="grid gap-4 md:grid-cols-2">
          <p className="flex items-start gap-3 rounded-2xl border border-border bg-card px-5 py-4 leading-relaxed">
            <SquareParkingIcon aria-hidden className="mt-0.5 size-6 shrink-0 text-pink" />
            <span>
              <strong>Seaholm Garage validation</strong> can be found inside the surrounding businesses. Trader
              Joe&apos;s is easy to reach through the sliding glass doors inside the garage.
            </span>
          </p>
          <p className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-center leading-relaxed">
            <ZapIcon aria-hidden className="size-6 shrink-0 text-pink" />
            <span className="max-w-md">
              <strong>Please don&apos;t park in the EV charging spots</strong> along Electric Drive.
            </span>
          </p>
        </div>
      </Section>

      {/* What to expect: six steps along a dotted line, on a soft pink wash that the step badges ring themselves in.
          A snap-scroll row on small screens. */}
      <Section
        id="what-to-expect"
        className="bg-[color-mix(in_oklab,var(--color-pink)_10%,var(--background))]"
        innerClassName="gap-10 py-16 lg:py-18"
      >
        <SectionIntro eyebrow="When you join us" title="What to expect" />
        <div className="relative">
          <svg
            aria-hidden
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            fill="none"
            className="absolute top-0 left-[4%] hidden h-10 w-[92%] stroke-pink min-[900px]:block"
          >
            <path
              d="M0 20 C 100 0, 150 40, 250 20 S 400 0, 500 20 S 650 40, 750 20 S 900 0, 1000 20"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
          </svg>
          <ol className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 min-[900px]:grid min-[900px]:grid-cols-6 min-[900px]:overflow-visible min-[900px]:pb-0">
            {walkSteps.map((step, i) => (
              <li
                key={step.title}
                className="group relative flex min-w-0 shrink-0 basis-[68%] snap-start flex-col gap-2 pt-12 min-[900px]:basis-auto min-[900px]:even:mt-8"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-pink font-heading text-xl text-charcoal shadow-[0_0_0_6px_color-mix(in_oklab,var(--color-pink)_10%,var(--background))] min-[900px]:group-even:-top-8"
                >
                  {i + 1}
                </span>
                <Photo
                  src={step.photo}
                  alt={step.alt}
                  sizes="(min-width: 900px) 16vw, 68vw"
                  className="aspect-[4/5] rounded-[1.25rem] shadow-[0_18px_40px_-26px_rgb(43_37_32/0.6)]"
                />
                <p className="eyebrow mt-2 text-berry dark:text-pink">{step.tag}</p>
                <h3 className="text-xl leading-tight">{step.title}</h3>
                <p className="text-sm leading-normal text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* FAQ, with the question we get most beside it. */}
      <Section id="faq" innerClassName="grid gap-12 pb-10 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:pb-10">
        <div className="flex flex-col gap-8">
          <SectionIntro eyebrow="Walk FAQ" title="Good questions">
            <p>
              Didn&apos;t see your question answered?{' '}
              <a href={`mailto:${siteEmail}`} className={linkClass}>
                Please contact us
              </a>{' '}
              with your question! Looking to volunteer? Check out our{' '}
              <Link href="/volunteer" className={linkClass}>
                Volunteer page
              </Link>
              .
            </p>
          </SectionIntro>
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-berry dark:text-pink">The question we get most</p>
            <RainDm />
            <RainCarousel />
          </div>
        </div>
        <Faq items={walkFaq} />
      </Section>

      {/* Route. Last, because it's the least essential. */}
      <Section innerClassName="pt-10 lg:pt-10">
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
              className={linkClass}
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
    </>
  );
}
