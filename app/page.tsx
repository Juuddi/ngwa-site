import { ArrowRightIcon, ArrowUpRightIcon, HeartIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CountUp } from '@/components/count-up';
import { Marquee } from '@/components/marquee';
import { NewsletterModal } from '@/components/newsletter-modal';
import { Photo } from '@/components/photo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getUpcomingWalks } from '@/lib/upcoming-walks';
import { sweatpalsUrl, weeklyWalk } from '@/lib/walks';

const stats = [
  { value: 4, suffix: '+', label: 'Years of weekly walks' },
  { value: 225, suffix: '+', label: 'Walks hosted' },
  { value: 10000, suffix: '+', label: 'Attendees' },
  { value: 145, suffix: 'K+', label: 'Monthly online reach' },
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

// Paragraph text is plain strings; `strong` marks the phrase set in bold.
type Paragraph = { text: string; strong?: string };

const rows: readonly {
  eyebrow: string;
  title: string;
  intro: string;
  stat?: { value: string; label: string; source: string };
  quote?: { text: string; caption: string };
  subtitle?: string;
  paragraphs?: readonly Paragraph[];
  list?: readonly string[];
  // The last row swaps its text link for the local guide card.
  cta?: { label: string; href: string };
  photo: { src: string; alt: string; position?: string };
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
    photo: {
      src: '/photos/home-mission.jpg',
      alt: 'Smiling women walking together on the trail at golden hour',
      position: '50% 60%',
    },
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
    quote: { text: 'I just moved here yesterday.', caption: 'Words we hear from our walkers almost every week.' },
    paragraphs: [
      {
        text: 'Austin can feel like a city people pass through, but so many women pick up their lives to start over here, and we’re often their first landing place: where they make their first friends, find roommates and even make job connections. We also walk alongside women who’ve called Austin home their whole lives.',
      },
      {
        text: 'We believe in the magic of this city, and we’re honored to exist within it. Our walks take place along the Ann and Roy Butler Hike-and-Bike Trail, cared for by The Trail Conservancy, in the heart of the city we love.',
        strong: 'We believe in the magic of this city, and we’re honored to exist within it.',
      },
    ],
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
    title: 'Every Wednesday. Always free.',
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

// Sets the `strong` phrase in bold.
function Rich({ p }: { p: Paragraph }) {
  const phrase = p.strong;
  const at = phrase ? p.text.indexOf(phrase) : -1;
  if (!phrase || at === -1) return p.text;
  return (
    <>
      {p.text.slice(0, at)}
      <strong className="font-semibold text-foreground">{phrase}</strong>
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
    note: 'Give your time, grow the community',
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
    note: 'Connect with our audience',
    href: '/brand-partnerships',
    tone: 'bg-berry text-cream',
    fade: 'to-berry',
    photo: '/photos/partner-pepsi-walker.jpg',
  },
] as const;

// The root layout already carries the home metadata, so this page exports none.
export default async function HomePage() {
  // Undefined when Sweatpals can't be reached; the ticket then falls back to the standing weekly walk.
  const nextWalk = (await getUpcomingWalks())[0];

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
            <div className="flex w-fit flex-col items-start">
              {/* Taped note tucked behind the ticket, like the notes on Local Partnerships. */}
              <p className="sticker relative -mb-5 ml-8 flex items-center gap-2.5 rounded-sm bg-butter px-6 pt-6 pb-9 font-heading text-[1.7rem] leading-none text-charcoal shadow-[0_2px_3px_rgb(0_0_0/0.06),0_22px_40px_-22px_rgb(0_0_0/0.7)] [--delay:1100ms] [--tilt:-4deg]">
                <span
                  aria-hidden
                  className="absolute -top-3 left-1/2 h-[26px] w-[86px] -translate-x-1/2 -rotate-3 bg-pink/40 [clip-path:polygon(3%_0,97%_4%,100%_50%,96%_100%,2%_96%,0_50%)]"
                />
                You are not alone. <HeartIcon aria-hidden className="size-6 fill-pink text-pink" />
              </p>
              <a
                href={nextWalk?.rsvp ?? sweatpalsUrl}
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
                    {nextWalk ? `${nextWalk.date}, ${nextWalk.time}` : `Every ${weeklyWalk.day}, ${weeklyWalk.time}`}
                  </span>
                </span>
                <span className="flex items-center gap-1 border-l-2 border-dashed border-charcoal/25 px-4 font-semibold">
                  RSVP <ArrowUpRightIcon className="size-4.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats, then More than a walk, on one continuous pink field. */}
      <section className="on-pink relative z-10 overflow-x-clip bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-24 md:px-8 lg:pb-32">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 pt-16 pb-12 lg:grid-cols-4 lg:pt-20 lg:pb-14">
            {stats.map(stat => (
              <div key={stat.label} className="flex flex-col gap-3 border-t-2 border-charcoal/80 pt-5">
                <p className="font-heading text-[clamp(2.4rem,9vw,5rem)] leading-none lg:text-[min(4.6vw,4.75rem)]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="eyebrow">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="eyebrow opacity-70">An Austin, TX based 501(c)(3) nonprofit</p>
              <h2 className="text-6xl leading-[0.95] md:text-8xl">More than a walk.</h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {pillars.map(p => (
                <article
                  key={p.eyebrow}
                  className={cn(
                    'relative flex flex-col overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-30px_rgb(43_37_32/0.5)] transition-transform duration-300 hover:-translate-y-1.5',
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
                  <div className="flex flex-1 flex-col items-start gap-4 p-8 md:px-9 md:pb-9">
                    <p className={cn('eyebrow', p.eyebrowTone)}>{p.eyebrow}</p>
                    <h3 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.05]">{p.title}</h3>
                    <p className="text-lg leading-relaxed opacity-85">{p.body}</p>
                    <Button
                      size="xl"
                      variant={p.cta.variant}
                      render={<Link href={p.cta.href} />}
                      nativeButton={false}
                      className="mt-auto after:absolute after:inset-0"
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
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-5 pt-16 pb-24 md:px-8 lg:gap-28 lg:pt-20 lg:pb-36">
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
              position={row.photo.position}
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
                <figure className="flex flex-col gap-1.5">
                  <blockquote className="border-l-4 border-pink pl-4 font-heading text-[clamp(1.3rem,1.9vw,1.75rem)] leading-tight text-berry dark:text-pink">
                    &ldquo;{row.quote.text}&rdquo;
                  </blockquote>
                  <figcaption className="pl-5 text-[0.95rem] text-muted-foreground italic">
                    {row.quote.caption}
                  </figcaption>
                </figure>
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
              {row.cta ? (
                <Link
                  href={row.cta.href}
                  className="group inline-flex w-fit items-center gap-2 font-semibold underline decoration-pink decoration-2 underline-offset-[6px]"
                >
                  {row.cta.label}
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/local-guide"
                    className="group relative flex max-w-[34rem] items-center gap-4 overflow-hidden rounded-3xl border-2 border-pink bg-card px-5 py-5 text-card-foreground shadow-[0_18px_40px_-24px_var(--color-pink)] transition duration-300 after:absolute after:inset-y-0 after:-left-[60%] after:w-2/5 after:bg-linear-100 after:from-transparent after:via-white/75 after:to-transparent hover:-translate-y-1 hover:shadow-[0_24px_50px_-22px_var(--color-pink)] motion-safe:after:animate-[guide-shine_3.6s_ease-in-out_infinite] dark:after:via-white/15"
                  >
                    <span
                      aria-hidden
                      className="origin-bottom text-4xl leading-none motion-safe:animate-[pin-bounce_1.8s_ease-in-out_infinite]"
                    >
                      📍
                    </span>
                    <span className="flex flex-1 flex-col gap-1">
                      <span className="text-xs font-bold tracking-[0.12em] text-berry uppercase dark:text-pink">
                        New to Austin? Or just curious?
                      </span>
                      <span className="font-heading text-[clamp(1.35rem,2vw,1.7rem)] leading-[1.1]">
                        Check out our Austin Local Guide
                      </span>
                      <span className="text-[0.95rem] text-muted-foreground">
                        Our walkers’ favorite spots to eat, move, explore and meet people.
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="grid size-10 flex-none place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <ArrowRightIcon className="size-4.5" />
                    </span>
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    Local nonprofit or business?{' '}
                    <Link href="/local-partnerships" className="underline underline-offset-[3px]">
                      Partner with us
                    </Link>
                  </p>
                </>
              )}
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

      {/* Only once Mailchimp is connected, so nobody gets a form that can't sign them up. */}
      {process.env.MAILCHIMP_API_KEY && <NewsletterModal />}
    </>
  );
}
