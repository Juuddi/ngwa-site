import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CountUp } from '@/components/count-up';
import { Marquee } from '@/components/marquee';
import { NewsletterModal } from '@/components/newsletter-modal';
import { Photo } from '@/components/photo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { upcomingWalks, weeklyWalk } from '@/lib/walks';

const nextWalk = upcomingWalks[0];

const stats = [
  { value: 4, suffix: '+', label: 'Years of weekly walks' },
  { value: 200, suffix: '+', label: 'Walks hosted' },
  { value: 10000, suffix: '+', label: 'Cumulative attendees' },
  { value: 46, suffix: 'k+', label: 'Social media community' },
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

// Paragraph text is plain strings; `strong` marks the phrase set in bold, `link` the phrase that links.
type Paragraph = { text: string; strong?: string; link?: { phrase: string; href: string } };

const rows: readonly {
  eyebrow: string;
  title: string;
  intro: string;
  stat?: { value: string; label: string; source: string };
  quote?: string;
  subtitle?: string;
  paragraphs?: readonly Paragraph[];
  list?: readonly string[];
  cta: { label: string; href: string };
  photo: { src: string; alt: string };
}[] = [
  {
    eyebrow: 'Our mission',
    title: 'Safety, well-being & community',
    intro:
      'The mission of No Girl Walks Alone is to promote women’s safety, well-being, & community building through consistent, accessible walks that foster connection and belonging.',
    stat: {
      value: '1 in 2',
      label: 'U.S. adults report experiencing loneliness.',
      source: 'U.S. Surgeon General’s Advisory on Loneliness and Isolation, 2023',
    },
    paragraphs: [
      {
        text: 'Loneliness has been called a public health epidemic. We’re combating it the simplest way we know: by building safe, consistent spaces where women can show up, be seen and find community, every single week.',
        strong: 'safe, consistent spaces',
      },
    ],
    cta: { label: 'Read our story', href: '/about' },
    photo: { src: '/photos/home-mission.jpg', alt: 'A crowd of women walking the trail at sunset' },
  },
  {
    eyebrow: 'Connect offline',
    title: 'Phones away. Everyone welcome.',
    intro:
      'Our walks are a chance to tuck your phone away, get outside and connect without the noise of the digital world.',
    subtitle: 'Come as you are.',
    paragraphs: [
      {
        text: 'There’s no expectation to look, dress or act a certain way. No performing, no pretending, no need to be any version of yourself other than you. Just show up as you are, because everyone walks with us. Seriously.',
        strong: 'Just show up as you are',
      },
    ],
    list: [
      'Women of all ages, races, body types and backgrounds',
      'Locals, newcomers, solo attendees & friend groups',
      'First-time walkers & weekly regulars',
    ],
    cta: { label: 'Join us this Wednesday', href: '/walk-with-us' },
    photo: { src: '/photos/home-offline.jpg', alt: 'Two friends laughing as they walk across a bridge' },
  },
  {
    eyebrow: 'Local Austin community',
    title: 'Helping Austin feel like home.',
    intro: '',
    quote: 'I just moved here yesterday.',
    paragraphs: [
      {
        text: 'We hear it almost every single week. Austin can feel like a city people pass through, but so many women pick up their lives to start over here, and we’re often their first landing place: where they make their first friends, find roommates and even make job connections. We also walk alongside women who’ve called Austin home their whole lives.',
      },
      {
        text: 'We believe in the magic of this city, and we’re honored to exist within it. Our walks take place along the Ann and Roy Butler Hike-and-Bike Trail, cared for by The Trail Conservancy, in the heart of the city we love.',
        strong: 'We believe in the magic of this city, and we’re honored to exist within it.',
      },
      {
        text: 'We also welcome local nonprofits and businesses to plug in to our mission.',
        link: { phrase: 'local nonprofits and businesses', href: '/local-partnerships' },
      },
    ],
    cta: { label: 'Explore our Austin local guide', href: '/local-partnerships#guide' },
    photo: {
      src: '/photos/home-local.jpg',
      alt: 'Four walkers in NGWA caps under The Trail Conservancy tent',
    },
  },
];

// More than a walk: the two halves of what we are.
const pillars = [
  {
    eyebrow: 'Free weekly walks · Downtown Austin',
    title: (
      <>
        Every Wednesday.
        <br />
        Always free.
      </>
    ),
    body: 'Come solo, leave with friends. Our walks are open to every woman and will always be free: a chance to put your phone down, get outside and meet your people.',
    cta: { label: 'Walk with us', href: '/walk-with-us', variant: 'default' },
    photo: { src: '/photos/about-founder-group.jpg', alt: 'Walkers crossing the bridge over Lady Bird Lake' },
    tone: 'bg-cream text-charcoal dark:bg-card dark:text-card-foreground',
    eyebrowTone: 'text-berry dark:text-pink',
  },
  {
    eyebrow: 'A community on a mission',
    title: 'A movement.',
    body: 'We believe in a world where no woman walks alone through life. We’re on a mission to make sure no woman is navigating life alone, and to keep this community free, welcoming and here for years to come.',
    cta: { label: 'Support our mission', href: '/donate', variant: 'onCharcoal' },
    photo: { src: '/photos/story-2026-all-in.jpg', alt: 'Hundreds of walkers cheering on the lawn downtown' },
    tone: 'bg-charcoal text-cream',
    eyebrowTone: 'text-pink',
  },
] as const;

// Sets the `strong` phrase in bold and turns the `link` phrase into a link.
function Rich({ p }: { p: Paragraph }) {
  const phrase = p.strong ?? p.link?.phrase;
  const at = phrase ? p.text.indexOf(phrase) : -1;
  if (!phrase || at === -1) return p.text;
  const inner = p.strong ? (
    <strong className="font-semibold text-foreground">{phrase}</strong>
  ) : (
    <Link
      href={p.link!.href}
      className="font-semibold text-foreground underline decoration-pink decoration-2 underline-offset-4"
    >
      {phrase}
    </Link>
  );
  return (
    <>
      {p.text.slice(0, at)}
      {inner}
      {p.text.slice(at + phrase.length)}
    </>
  );
}

// `fade` is the card color as a gradient stop, so the photo melts into the panel below it.
const journeys = [
  {
    title: 'Walks',
    note: 'Lace up and show up',
    href: '/walk-with-us',
    tone: 'bg-pink text-charcoal',
    fade: 'to-pink',
    photo: '/photos/journey-walks.jpg',
  },
  {
    title: 'Volunteers',
    note: 'Lead, welcome, sweep',
    href: '/volunteer',
    tone: 'bg-charcoal text-cream',
    fade: 'to-charcoal',
    photo: '/photos/about-volunteers-tent.jpg',
  },
  {
    title: 'Local Partnerships',
    note: 'For Austin businesses',
    href: '/local-partnerships',
    tone: 'bg-clay text-charcoal',
    fade: 'to-clay',
    photo: '/photos/journey-local.jpg',
  },
  {
    title: 'Brands & Partnerships',
    note: 'Reach 46k+ women',
    href: '/brand-partnerships',
    tone: 'bg-berry text-cream',
    fade: 'to-berry',
    photo: '/photos/partner-pepsi-walker.jpg',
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
          className="absolute inset-0 -z-20 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-charcoal/15"
        />
        <div
          aria-hidden
          className="absolute -right-24 -bottom-40 -z-20 size-[38rem] rounded-full bg-pink/25 blur-[120px]"
        />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pt-40 pb-16 md:px-8 md:pb-24">
          <h1 className="max-w-5xl text-[clamp(3.25rem,8.5vw,8rem)] leading-[0.92] [text-shadow:0_2px_28px_rgb(43_37_32/0.5)] lg:max-w-[min(64rem,72%)]">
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
              className="sticker flex w-fit items-stretch rounded-2xl bg-cream text-charcoal shadow-[0_14px_24px_-8px_rgb(0_0_0/0.5)] outline-offset-4 outline-pink [--delay:800ms] [--tilt:3deg] focus-visible:outline-3"
            >
              <span className="flex flex-col gap-0.5 py-3 pr-5 pl-5">
                <span className="flex items-center gap-2 text-sm font-semibold text-berry">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-pink opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-pink" />
                  </span>
                  Next walk
                </span>
                <span className="font-heading text-2xl leading-tight">
                  {nextWalk.date}, {weeklyWalk.time}
                </span>
              </span>
              <span className="flex items-center gap-1 border-l-2 border-dashed border-charcoal/25 px-4 font-semibold">
                RSVP <ArrowUpRightIcon className="size-4.5" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* You are not alone: stats, then More than a walk, on one continuous pink field. */}
      <section className="on-pink relative overflow-hidden bg-pink text-charcoal">
        <svg
          aria-hidden
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-10 h-32 w-full md:top-14"
        >
          <path
            d="M0 110 C 280 70, 520 60, 760 90 S 1180 10, 1440 60"
            fill="none"
            stroke="white"
            strokeOpacity="0.8"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            vectorEffect="non-scaling-stroke"
            style={{ ['--path-length' as string]: 1, animation: 'path-draw 3.2s cubic-bezier(.6,.1,.2,1) .2s both' }}
          />
        </svg>
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-16 px-5 pt-20 pb-24 md:px-8 lg:gap-20 lg:pt-24 lg:pb-32">
          <h2 className="text-center text-6xl leading-[0.95] text-cream [text-shadow:0_2px_20px_rgb(184_51_143/0.35)] md:text-8xl">
            You are not alone.
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {stats.map(stat => (
              <div key={stat.label} className="flex flex-col gap-3 border-t-2 border-charcoal/80 pt-5">
                <p className="font-heading text-[clamp(2.4rem,9vw,5rem)] leading-none lg:text-[min(4.6vw,4.75rem)]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="eyebrow">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-10 pt-8">
            <div className="flex flex-col gap-4">
              <p className="eyebrow opacity-70">An Austin, TX based 501(c)(3) nonprofit</p>
              <h2 className="text-6xl leading-[0.95] md:text-8xl">More than a walk.</h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {pillars.map(p => (
                <article
                  key={p.eyebrow}
                  className={cn(
                    'flex flex-col overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-30px_rgb(43_37_32/0.5)]',
                    p.tone
                  )}
                >
                  <div className="relative aspect-[8/5] bg-clay">
                    <Image
                      src={p.photo.src}
                      alt={p.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-5 p-8 md:p-12">
                    <p className={cn('eyebrow', p.eyebrowTone)}>{p.eyebrow}</p>
                    <h3 className="text-4xl leading-[1.05] md:text-5xl">{p.title}</h3>
                    <p className="text-lg leading-relaxed opacity-80">{p.body}</p>
                    <Button
                      size="xl"
                      variant={p.cta.variant}
                      render={<Link href={p.cta.href} />}
                      nativeButton={false}
                      className="mt-auto"
                    >
                      {p.cta.label} <ArrowRightIcon />
                    </Button>
                  </div>
                </article>
              ))}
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
              'grid items-center gap-10 lg:grid-cols-2 lg:gap-24',
              i % 2 === 1 && 'lg:[&>*:first-child]:order-last'
            )}
          >
            <Photo
              src={row.photo.src}
              alt={row.photo.alt}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/5] w-full md:aspect-[3/2] lg:aspect-[4/5]"
            />
            <div className="flex flex-col gap-6">
              <p className="eyebrow flex items-center gap-3 text-berry dark:text-pink">
                <span className="text-muted-foreground">0{i + 1}</span>
                {row.eyebrow}
              </p>
              <h2 className="text-5xl leading-[0.98] text-balance md:text-6xl">{row.title.replace(/-/g, '\u2011')}</h2>
              {row.intro ? <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{row.intro}</p> : null}
              {row.stat ? (
                <div className="flex flex-col gap-2 border-l-4 border-pink pl-6">
                  <p className="font-heading text-6xl leading-none text-berry dark:text-pink md:text-7xl">
                    {row.stat.value}
                  </p>
                  <p className="text-xl font-semibold">{row.stat.label}</p>
                  <p className="text-xs text-muted-foreground">{row.stat.source}</p>
                </div>
              ) : null}
              {row.quote ? (
                <blockquote className="border-l-4 border-pink pl-6 font-heading text-4xl leading-tight text-berry dark:text-pink md:text-5xl">
                  &ldquo;{row.quote}&rdquo;
                </blockquote>
              ) : null}
              {row.subtitle ? <h3 className="text-3xl md:text-4xl">{row.subtitle}</h3> : null}
              {row.paragraphs?.map(p => (
                <p key={p.text} className="max-w-lg text-lg leading-relaxed text-muted-foreground">
                  <Rich p={p} />
                </p>
              ))}
              {row.list ? (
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
              ) : null}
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
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {journeys.map((j, i) => (
              <li key={j.title}>
                <Link
                  href={j.href}
                  className={cn(
                    'group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1',
                    j.tone
                  )}
                >
                  <span className="absolute inset-x-0 top-0 h-[68%]">
                    <Image
                      src={j.photo}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span
                      aria-hidden
                      className={cn('absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent', j.fade)}
                    />
                  </span>
                  <span className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-charcoal/40 py-1.5 pr-2 pl-3 font-mono text-xs tracking-[0.2em] text-cream backdrop-blur-sm">
                    0{i + 1}
                    <ArrowUpRightIcon className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="relative flex flex-col gap-2 p-6 pt-0">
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
