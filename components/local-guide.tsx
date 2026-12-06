import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ShareSpotForm } from '@/components/local-forms';
import {
  AclFlags,
  AustinSkyline,
  FloatingLikes,
  InstagramGlyph,
  InstagramLogo,
  TexasOutline,
  TwinkleLights,
} from '@/components/local-guide-art';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { WalkingPath } from '@/components/walking-path';
import {
  type BestSpot,
  bestSpots,
  dayTimes,
  droneCredit,
  essentials,
  type PhotoCredit,
  perfectDayCredit,
  perfectDays,
  season,
  sharePhoto,
} from '@/lib/local-guide';
import { cn } from '@/lib/utils';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const textLink = 'inline-flex items-center gap-1 text-sm font-semibold underline decoration-2 underline-offset-4';

// The small "Photo: …" chip in the corner of a credited photo. Its parent must be `relative`.
function CreditChip({ credit }: { credit: PhotoCredit }) {
  const className = 'absolute right-2 bottom-2 rounded-sm bg-charcoal/60 px-1.5 py-0.5 text-[0.65rem] text-cream';
  return credit.href ? (
    <a href={credit.href} {...external} className={className}>
      Photo: {credit.label} ↗
    </a>
  ) : (
    <span className={className}>Photo: {credit.label}</span>
  );
}

// Light pink hero: the welcome on the left, Kevin's drone footage on the right with his credit card hanging off
// its corner. The band is light in both themes, so the type is charcoal.
function Hero() {
  return (
    <section className="guide-hero relative isolate overflow-hidden text-charcoal lg:min-h-svh">
      <WalkingPath className="absolute inset-0 -z-10 size-full opacity-35" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pt-32 pb-16 md:px-8 lg:pt-34 lg:pb-20">
        <div className="flex flex-col gap-5 lg:max-w-[min(42%,34rem)]">
          <p className="eyebrow text-berry">Our Austin Local Guide</p>
          <h1 className="text-5xl leading-none md:text-6xl lg:text-[clamp(2.8rem,4.4vw,4.4rem)]">
            Welcome to Austin. <span className="text-berry">We&apos;re so glad you&apos;re here.</span>
          </h1>
          <p className="text-lg leading-relaxed text-charcoal/80">
            Our love for this city runs deep, and we want you to feel connected to it. Whether you moved here yesterday
            or you&apos;ve called Austin home for years, these are{' '}
            <strong className="text-charcoal">the places we love and can wholeheartedly recommend</strong>, picked by
            our walk leaders and the women who know this city best.
          </p>
          <p className="font-heading text-xl leading-snug text-charcoal/80">
            Meet your people on a Wednesday walk, then take your new friends out to explore everything Austin has to
            offer. ♡
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="xl" render={<a href="#essentials" />} nativeButton={false}>
              Start exploring <ArrowDownIcon data-icon="inline-end" />
            </Button>
            {/* The outline button for dark bands, recolored for this light one. */}
            <Button
              size="xl"
              variant="onDark"
              className="border-charcoal/35 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-cream"
              render={<Link href="/walk-with-us" />}
              nativeButton={false}
            >
              Walk with us
            </Button>
          </div>
        </div>

        <div className="relative aspect-4/5 w-full lg:absolute lg:top-23 lg:right-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:aspect-auto lg:h-[calc(100svh-7.25rem)] lg:max-h-[60rem] lg:w-[min(40vw,42rem)]">
          <TexasOutline className="absolute top-[4%] -left-[470px] -z-10 hidden w-[560px] lg:block" />
          <div className="relative size-full overflow-hidden rounded-[1.75rem] shadow-[0_40px_90px_-40px_rgb(80_30_55/0.6)]">
            {/* The poster stands in for the video until it loads, and when motion is reduced. */}
            <Image
              src="/video/guide-drone-poster.jpg"
              alt="Drone view of Lady Bird Lake and the downtown Austin skyline"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_58%]"
            />
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/video/guide-drone-poster.jpg"
              aria-hidden
              className="absolute inset-0 size-full object-cover object-[50%_58%] motion-reduce:hidden"
            >
              <source src="/video/guide-drone.mp4" type="video/mp4" />
            </video>
          </div>
          <a
            href={droneCredit.href}
            {...external}
            className="absolute bottom-4 left-1/2 flex w-[88%] -translate-x-1/2 items-center gap-3 rounded-2xl border border-cream/20 bg-charcoal/55 px-4 py-3 text-cream backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-berry/60 lg:-bottom-6 lg:-left-12 lg:w-auto lg:max-w-72 lg:translate-x-0"
          >
            <InstagramLogo className="size-10 shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="text-[0.62rem] font-bold tracking-[0.14em] text-pink uppercase">Drone footage by</span>
              <strong>{droneCredit.handle}</strong>
              <span className="mt-0.5 text-xs text-cream/80">{droneCredit.body}</span>
            </span>
            <FloatingLikes className="-top-0.5 right-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

// "This season in Austin". It renders from `season` in lib/local-guide.ts and disappears when that is null. The
// ACL flags are planted in its top edge and stand up into the hero (desktop only), so they go with it.
function SeasonBand() {
  if (!season) return null;
  const { walk } = season;
  return (
    <Section
      className="relative z-10 bg-charcoal text-cream"
      innerClassName="grid items-center gap-8 py-14 lg:grid-cols-[1.25fr_0.9fr] lg:gap-14 lg:py-14"
    >
      <AclFlags className="guide-flags absolute hidden lg:flex" />
      <TwinkleLights />
      <div className="relative flex flex-col items-start gap-4">
        <p className="eyebrow text-pink">{season.eyebrow}</p>
        <h2 className="text-4xl leading-none md:text-5xl">{season.title}</h2>
        <p className="max-w-xl text-lg leading-relaxed text-cream/75">{season.body}</p>
        <a
          href={season.link.href}
          {...external}
          className="font-bold text-pink underline decoration-2 underline-offset-4"
        >
          {season.link.label} ↗
        </a>
      </div>
      {walk && (
        <div className="relative flex flex-col items-start gap-3 rounded-3xl border-2 border-dashed border-pink/60 bg-cream p-6 text-charcoal shadow-[0_20px_50px_-25px_rgb(0_0_0/0.6)]">
          <div>
            <p className="eyebrow text-berry">Walk it with us</p>
            <h3 className="mt-1 text-2xl leading-tight">{walk.title}</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {walk.facts.map(fact => (
              <li key={fact.text} className="flex gap-2">
                <span aria-hidden className="w-6 shrink-0">
                  {fact.icon}
                </span>
                {fact.text}
              </li>
            ))}
          </ul>
          <Button size="xl" className="mt-1" render={<a href={walk.rsvp.href} {...external} />} nativeButton={false}>
            {walk.rsvp.label} <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      )}
    </Section>
  );
}

function Essentials() {
  return (
    <Section
      id="essentials"
      className="guide-dusk relative overflow-hidden"
      innerClassName="relative gap-8 pb-10 lg:pb-10"
    >
      <AustinSkyline className="pointer-events-none absolute top-6 right-5 h-[170px] w-[70%] opacity-55 md:right-8 md:h-[250px] md:w-[min(44%,540px)] md:opacity-100" />
      <SectionIntro title="The Austin Essentials" className="relative">
        <p>New to town? Start here. These are the places that make Austin, Austin.</p>
      </SectionIntro>
      <ul className="relative grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {essentials.map(place => (
          <li key={place.name} className="group flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border">
            <div className="relative">
              <Photo
                src={place.photo.src}
                alt={place.photo.alt}
                position={place.photo.position}
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-4/3 rounded-none [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
              />
              {place.photo.credit && <CreditChip credit={place.photo.credit} />}
            </div>
            <div className="flex flex-1 flex-col items-start gap-2 p-6">
              <p className="eyebrow text-berry dark:text-pink">{place.label}</p>
              <h3 className="text-2xl leading-tight">{place.name}</h3>
              <p className="leading-relaxed text-muted-foreground">{place.body}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2">
                <a href={place.map} {...external} className={textLink}>
                  Google Maps <ArrowUpRightIcon className="size-4" />
                </a>
                <a href={place.more} {...external} className={textLink}>
                  Learn more <ArrowUpRightIcon className="size-4" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// Three itineraries as stacked rows. On wide screens the columns line up under the time-of-day labels.
function PerfectDay() {
  const columns = 'sm:grid-cols-3 lg:grid-cols-[220px_repeat(3,1fr)]';
  return (
    <Section id="perfect-day" className="bg-pink/10" innerClassName="gap-4 pt-11 pb-6 lg:pt-11 lg:pb-6">
      <SectionIntro eyebrow="Plan your day" title="A perfect day in Austin">
        <p>Three of our favorite ways to spend a day here, stop by stop. Bring the friends you met on Wednesday.</p>
      </SectionIntro>
      <div>
        <div
          aria-hidden
          className={cn(
            'eyebrow mb-3 hidden gap-5 border-b border-berry/20 px-5 pb-2 font-bold text-berry sm:grid dark:text-pink',
            columns
          )}
        >
          <span className="hidden lg:block" />
          {dayTimes.map(time => (
            <span key={time}>{time}</span>
          ))}
        </div>
        <div className="flex flex-col gap-5">
          {perfectDays.map(day => (
            <article
              key={day.title}
              className={cn(
                'grid items-start gap-5 rounded-3xl bg-card p-5 text-card-foreground shadow-[0_18px_40px_-30px_rgb(43_37_32/0.5)] ring-1 ring-border',
                columns
              )}
            >
              <div className="flex flex-col gap-2 sm:col-span-3 lg:col-span-1 lg:self-center">
                <p className="text-xs font-bold tracking-[0.14em] text-berry uppercase dark:text-pink">
                  <span aria-hidden>{day.icon}</span> {day.tag}
                </p>
                <h3 className="text-2xl leading-tight">{day.title}</h3>
              </div>
              {day.stops.map((stop, i) => (
                <a key={stop.name} href={stop.href} {...external} className="group relative flex flex-col gap-1.5">
                  <Photo
                    src={stop.photo}
                    alt=""
                    position={stop.position}
                    sizes="(min-width: 640px) 25vw, 100vw"
                    className="aspect-4/3 rounded-2xl [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                  />
                  <p className="eyebrow mt-1 text-berry sm:hidden dark:text-pink">{stop.time}</p>
                  <p className="font-heading text-lg leading-tight transition-colors group-hover:text-berry sm:mt-1 dark:group-hover:text-pink">
                    {stop.name} ↗
                  </p>
                  <p className="text-sm leading-normal text-muted-foreground">{stop.body}</p>
                  {i < day.stops.length - 1 && (
                    <ArrowRightIcon
                      aria-hidden
                      className="absolute top-[calc(37.5%-0.6rem)] -right-[1.15rem] hidden size-4 text-pink sm:block"
                    />
                  )}
                </a>
              ))}
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{perfectDayCredit}</p>
      </div>
    </Section>
  );
}

function SpotCard({ spot }: { spot: BestSpot }) {
  return (
    <li className="w-[220px] shrink-0 snap-start">
      <a href={spot.href} {...external} className="group flex flex-col gap-1.5">
        {spot.instagram ? (
          // Instagram-only accounts: their profile picture on an Instagram-gradient tile.
          <div className="relative grid h-[130px] place-items-center rounded-2xl bg-[linear-gradient(45deg,#feda75,#fa7e1e_30%,#d62976_60%,#4f5bd5)] text-white">
            <Photo
              src={spot.photo}
              alt=""
              sizes="92px"
              className="size-[92px] rounded-full shadow-[0_8px_20px_-8px_rgb(0_0_0/0.45)] ring-4 ring-white [&_img]:scale-110"
            />
            <InstagramGlyph className="absolute right-2.5 bottom-2 size-6 opacity-90" />
          </div>
        ) : (
          <Photo
            src={spot.photo}
            alt=""
            position={spot.position}
            sizes="220px"
            className="h-[130px] rounded-2xl [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
          />
        )}
        <p className="mt-1 leading-tight font-bold transition-colors group-hover:text-berry dark:group-hover:text-pink">
          {spot.name} ↗
        </p>
        <p className="text-sm leading-snug text-muted-foreground">{spot.body}</p>
      </a>
    </li>
  );
}

// One row per category; each row scrolls sideways with snap.
function BestSpots() {
  return (
    <Section id="best-spot" innerClassName="gap-4 pt-10 pb-6 lg:pt-10 lg:pb-6">
      <SectionIntro eyebrow="Our walkers’ picks" title="The best spot for…" />
      <div>
        {bestSpots.map(category => (
          <div
            key={category.title}
            className="grid gap-3 border-t border-foreground/10 py-5 lg:grid-cols-[220px_1fr] lg:items-center lg:gap-6"
          >
            <h3 className="flex items-center gap-2.5 text-2xl">
              <span aria-hidden>{category.icon}</span>
              {category.title}
            </h3>
            <ul className="flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pt-1 pb-3 [scrollbar-width:thin]">
              {category.spots.map(spot => (
                <SpotCard key={spot.name} spot={spot} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

// The Austin Local Guide page (/local-guide). All of its content is in lib/local-guide.ts.
export function LocalGuide() {
  return (
    <>
      <Hero />
      <SeasonBand />
      <Essentials />
      <PerfectDay />
      <BestSpots />

      <Section
        id="share-a-spot"
        className="bg-muted"
        innerClassName="grid items-start gap-12 pt-9 pb-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:pt-9 lg:pb-14"
      >
        <div className="flex flex-col gap-8">
          <SectionIntro eyebrow="Share your favorite spot" title="Have a place you love?">
            <p>
              Nominate them here to apply to be featured in our Local Guide.{' '}
              <strong className="text-foreground">This guide is built by our community.</strong>
            </p>
          </SectionIntro>
          <div className="relative">
            <Photo
              src={sharePhoto.src}
              alt={sharePhoto.alt}
              position={sharePhoto.position}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-16/10 shadow-[0_20px_50px_-30px_rgb(43_37_32/0.6)]"
            />
            {sharePhoto.credit && <CreditChip credit={sharePhoto.credit} />}
          </div>
        </div>
        <ShareSpotForm />
      </Section>

      <Section className="bg-charcoal text-cream" innerClassName="gap-6">
        <h2 className="max-w-4xl text-5xl leading-[0.98] md:text-7xl">
          New to Austin? Your first friend is one walk away.
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-cream/75">
          Join us <strong className="text-cream">any Wednesday</strong>. It&apos;s free and everyone is welcome. Just
          RSVP and come as you are.
        </p>
        <div>
          <Button size="xl" render={<Link href="/walk-with-us" />} nativeButton={false}>
            Find this week&apos;s walk
          </Button>
        </div>
        <p className="text-cream/75">
          <strong className="text-cream">Are you a local business?</strong> Learn how to get featured in our Local Guide
          and monthly newsletter.{' '}
          <Link href="/local-partnerships#ways" className="text-cream underline decoration-2 underline-offset-4">
            Explore Local Partnerships →
          </Link>
        </p>
      </Section>
    </>
  );
}
