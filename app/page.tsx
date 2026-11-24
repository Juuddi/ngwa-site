import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CountUp } from '@/components/count-up';
import { Marquee } from '@/components/marquee';
import { NewsletterModal } from '@/components/newsletter-modal';
import { Photo } from '@/components/photo';
import { WalkingPath } from '@/components/walking-path';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { upcomingWalks, weeklyWalk } from '@/lib/walks';

const nextWalk = upcomingWalks[0];

const stats = [
  { value: 4, suffix: '', label: 'Years of weekly walks' },
  { value: 200, suffix: '+', label: 'Walks hosted' },
  { value: 10000, suffix: '+', label: 'Cumulative attendees' },
  { value: 45, suffix: 'k+', label: 'Social media community' },
] as const;

const ticker = [
  'Every Wednesday',
  'Always free',
  'All walks of life',
  'Phones away',
  'Come solo',
  'Leave with friends',
  'Austin, TX',
] as const;

const rows = [
  {
    eyebrow: 'Our mission',
    title: 'Safety, well-being & community',
    body: 'The mission of No Girl Walks Alone is to promote women’s safety, well-being, & community building through consistent, accessible walks that foster connection and belonging.',
    cta: { label: 'Read our story', href: '/about' },
    photo: { src: '/photos/home-mission.jpg', alt: 'A crowd of women walking the trail at sunset' },
  },
  {
    eyebrow: 'Connect offline',
    title: 'Tuck your phone away',
    body: 'Our walks are a chance to tuck your phone away, get outside, and connect without the noise of the digital world. Show up exactly as you are.',
    cta: { label: 'Find a walk', href: '/walk-with-us' },
    photo: { src: '/photos/home-offline.jpg', alt: 'Two friends laughing as they walk across a bridge' },
  },
  {
    eyebrow: 'Who walks with us',
    title: 'Everyone. Seriously.',
    list: [
      'Women of all ages, races, body types, and backgrounds',
      'Locals, newcomers, solo attendees, & friend groups',
      'First time walkers & weekly regulars',
    ],
    cta: { label: 'Join this Wednesday', href: '/walk-with-us' },
    photo: { src: '/photos/home-who.jpg', alt: 'Four walkers with matching pink bags' },
  },
] as const;

const journeys = [
  { title: 'Walks', note: 'Lace up and show up', href: '/walk-with-us', tone: 'bg-pink text-charcoal' },
  { title: 'Volunteers', note: 'Lead, welcome, sweep', href: '/volunteer', tone: 'bg-charcoal text-cream' },
  {
    title: 'Local Partnerships',
    note: 'For Austin businesses',
    href: '/local-partnerships',
    tone: 'bg-clay text-charcoal',
  },
  {
    title: 'Brands & Partnerships',
    note: 'Reach 45k+ women',
    href: '/brand-partnerships',
    tone: 'bg-berry text-cream',
  },
] as const;

// The root layout already carries the home metadata, so this page exports none.
export default function HomePage() {
  return (
    <>
      {/* Hero. Drone footage over Lady Bird Lake, as on the WordPress site; the poster stands in for reduced motion. */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal text-cream">
        <Image src="/video/austin-drone-poster.jpg" alt="" fill priority sizes="100vw" className="-z-40 object-cover" />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/video/austin-drone-poster.jpg"
          aria-hidden
          className="absolute inset-0 -z-30 size-full object-cover motion-reduce:hidden"
        >
          <source src="/video/austin-drone.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/45"
        />
        <WalkingPath className="absolute inset-0 -z-10 size-full" />
        <div
          aria-hidden
          className="absolute -right-24 -bottom-40 -z-20 size-[38rem] rounded-full bg-pink/25 blur-[120px]"
        />
        <Image
          src="/ngwa-logo.png"
          alt=""
          width={420}
          height={420}
          priority
          className="absolute top-24 right-6 -z-10 hidden size-56 animate-[spin_60s_linear_infinite] rounded-full lg:block xl:right-16 xl:size-72"
        />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pt-40 pb-16 md:px-8 md:pb-24">
          <p className="eyebrow text-pink">No Girl Walks Alone · Austin, TX</p>
          <h1 className="max-w-5xl text-[clamp(3.25rem,8.5vw,8rem)] leading-[0.92] lg:max-w-[min(64rem,72%)]">
            Bringing women together from all <em>walks</em> of life
          </h1>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-wrap gap-3">
              <Button size="xl" render={<Link href="/walk-with-us" />} nativeButton={false}>
                Join our next walk!
              </Button>
              <Button size="xl" variant="onDark" render={<Link href="/volunteer" />} nativeButton={false}>
                Volunteer with us <ArrowRightIcon />
              </Button>
            </div>
            <a
              href={nextWalk.rsvp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-cream/20 bg-cream/5 p-4 pr-5 backdrop-blur-sm transition-colors hover:border-pink"
            >
              <span className="relative flex size-3">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-pink opacity-75" />
                <span className="relative inline-flex size-3 rounded-full bg-pink" />
              </span>
              <span className="flex flex-col">
                <span className="eyebrow text-cream/60">Next walk</span>
                <span className="font-heading text-xl">
                  {nextWalk.date} · {weeklyWalk.time}
                </span>
              </span>
              <ArrowUpRightIcon className="size-5 text-cream/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink" />
            </a>
          </div>
        </div>
      </section>

      {/* Stats + announcement: one continuous pink field, as on the WordPress site. */}
      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 py-20 md:px-8 lg:grid-cols-4 lg:py-28">
          {stats.map(stat => (
            <div key={stat.label} className="flex flex-col gap-3 border-t-2 border-charcoal/80 pt-5">
              <p className="font-heading text-[clamp(2.4rem,9vw,5rem)] leading-none lg:text-[min(4.6vw,4.75rem)]">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="eyebrow">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 pb-24 md:px-8 lg:pb-32">
          <div className="grid gap-10 rounded-[2rem] bg-cream p-8 text-charcoal shadow-[0_24px_60px_-30px_rgb(43_37_32/0.5)] md:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:p-20 dark:bg-card dark:text-card-foreground">
            <div className="flex flex-col gap-5">
              <p className="eyebrow text-berry dark:text-pink">An Austin, TX based 501(c)(3) nonprofit</p>
              <h2 className="text-6xl leading-[0.95] text-pink md:text-8xl">More than a walk.</h2>
            </div>
            <div className="flex flex-col gap-5 text-lg leading-relaxed">
              <p>
                We believe meaningful connection should be accessible to everyone. What started as a simple weekly walk
                has grown into a community where women find friendship, belonging, and a place to show up exactly as
                they are.
              </p>
              <p>
                As a nonprofit, we&apos;re committed to keeping these opportunities free, welcoming, and available for
                years to come.
              </p>
              <p className="font-heading text-2xl">
                Our weekly walks will remain <em>free</em> 🩷
              </p>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={ticker} className="bg-charcoal text-pink" />

      {/* Editorial rows. */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-5 py-24 md:px-8 lg:gap-36 lg:py-36">
        {rows.map((row, i) => (
          <article
            key={row.title}
            className={cn(
              'grid items-center gap-10 md:grid-cols-2 lg:gap-24',
              i % 2 === 1 && 'md:[&>*:first-child]:order-last'
            )}
          >
            <Photo src={row.photo.src} alt={row.photo.alt} className="aspect-[4/5] w-full" />
            <div className="flex flex-col gap-6">
              <p className="eyebrow flex items-center gap-3 text-berry dark:text-pink">
                <span className="text-muted-foreground">0{i + 1}</span>
                {row.eyebrow}
              </p>
              <h2 className="text-5xl leading-[0.98] md:text-6xl">{row.title}</h2>
              {'body' in row ? (
                <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{row.body}</p>
              ) : (
                <ul className="flex max-w-lg flex-col gap-3 text-lg">
                  {row.list.map(item => (
                    <li key={item} className="flex gap-3 border-b border-border pb-3">
                      <span aria-hidden className="text-pink">
                        ✦
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={row.cta.href}
                className="group inline-flex w-fit items-center gap-2 font-semibold underline decoration-pink decoration-2 underline-offset-[6px]"
              >
                {row.cta.label}
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* Start your journey. */}
      <section className="bg-muted">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-24 md:px-8 lg:py-32">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-berry dark:text-pink">Get involved</p>
            <h2 className="text-5xl leading-[0.98] md:text-7xl">
              Start your <em>journey</em>
            </h2>
            <p className="max-w-xl text-lg text-muted-foreground">
              There are many ways you can get involved and support our mission:
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journeys.map((j, i) => (
              <li key={j.title}>
                <Link
                  href={j.href}
                  className={cn(
                    'group flex aspect-[4/5] flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1',
                    j.tone
                  )}
                >
                  <span className="flex items-start justify-between font-mono text-xs tracking-[0.2em] uppercase opacity-70">
                    0{i + 1}
                    <ArrowUpRightIcon className="size-7 opacity-100 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="font-heading text-4xl leading-none">{j.title}</span>
                    <span className="text-sm opacity-80">{j.note}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NewsletterModal />
    </>
  );
}
