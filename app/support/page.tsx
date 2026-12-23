import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShareButton } from '@/components/share-button';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteUrl } from '@/lib/site';

// The landing page for our own community: Instagram stories and email link here. Readers already walk with us, so it
// is short, thanks them first, and offers three ways to help. (/welcome is the mail campaign's page, and /donate is
// the full campaign page.)

const page = navEntry('/support');

export const metadata: Metadata = navMetadata(page);

const stats = [
  { value: '4+', label: 'years of Wednesdays' },
  { value: '225+', label: 'walks hosted' },
  { value: '10,000+', label: 'attendees' },
];

const plans = [
  {
    title: 'Our team',
    body: 'Stipends and safety training for the women who lead your walks, and our first paid roles.',
  },
  { title: 'Our walks', body: 'The permits, insurance and gear behind a safe, well-run Wednesday.' },
  { title: 'Our foundation', body: 'The tools and everyday operations that keep us going for years to come.' },
];

const ways = [
  {
    title: 'Give',
    body: 'Funding is our biggest need for 2027. Any amount helps, one time or monthly.',
    photo: { src: '/photos/support-give.jpg', alt: 'Two walkers laughing with an arm in the air', position: '45% 50%' },
    action: (
      <Button size="xl" variant="onPink" render={<Link href="/donate#give" />} nativeButton={false}>
        Donate
      </Button>
    ),
  },
  {
    title: 'Share',
    body: 'Tell a friend, your group chat or your boss about us.',
    photo: {
      src: '/photos/volunteer-role-content-creator.jpg',
      alt: 'A phone filming two walkers with pink tote bags',
      position: '5% 50%',
    },
    action: (
      <ShareButton text="Check out No Girl Walks Alone, a weekly walking community for women in Austin." url={siteUrl}>
        Share
      </ShareButton>
    ),
  },
  {
    title: 'Volunteer',
    body: 'Join the team, from walk leaders to leadership positions opening in 2027.',
    photo: {
      src: '/photos/support-volunteer.jpg',
      alt: 'Team members laughing together on the bridge',
      position: '35% 50%',
    },
    action: (
      <Button size="xl" variant="onPink" render={<Link href="/volunteer" />} nativeButton={false}>
        Volunteer
      </Button>
    ),
  },
];

export default function SupportPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[25rem] flex-col overflow-hidden bg-charcoal text-cream md:min-h-[40rem]">
        <Image
          src="/photos/story-2026-all-in.jpg"
          alt="Hundreds of walkers gathered on the lawn in front of the Austin skyline"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_80%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/80 via-charcoal/35 to-transparent to-75%"
        />
        <h1 className="mx-auto w-full max-w-5xl px-5 pt-24 text-center text-[clamp(2.25rem,6vw,5rem)] leading-none md:pt-32">
          What started as a simple walk has grown into something so much bigger.
        </h1>
      </section>

      <section className="grid grid-cols-2 bg-[#ffd6ee] text-charcoal">
        <div className="flex flex-col justify-center gap-4 bg-[#ff9fd8] px-5 py-8 md:gap-6 md:px-12 md:py-20 lg:px-20">
          <h2 className="text-4xl leading-none md:text-7xl">You made this.</h2>
          <p className="max-w-md leading-snug md:text-xl md:leading-relaxed">
            You showed up, brought your friends and said hi to the new girl. Now we want to give more back to you.
          </p>
        </div>
        <div className="relative min-h-72 md:min-h-[36rem]">
          <Image
            src="/photos/journey-walks.jpg"
            alt="Walkers laughing with their arms in the air on a Wednesday walk"
            fill
            sizes="50vw"
            className="object-cover object-[50%_40%]"
          />
        </div>
        <dl className="col-span-2 mx-auto grid w-full max-w-6xl grid-cols-3 gap-3 px-5 py-8 text-center md:px-8 md:py-14">
          {stats.map(stat => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm leading-tight md:text-lg">{stat.label}</dt>
              <dd className="font-heading text-3xl leading-none md:text-7xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:gap-14 md:px-8 md:py-24">
          <div className="mx-auto flex max-w-3xl flex-col gap-3 text-center md:gap-5">
            <h2 className="text-4xl leading-none md:text-6xl">What’s next in 2027</h2>
            <p className="text-lg leading-snug md:text-xl md:leading-relaxed">
              We’re investing in the team and the work behind every Wednesday, so we can keep showing up for you.
            </p>
          </div>
          <ul className="grid gap-5 md:grid-cols-3 md:gap-10">
            {plans.map(plan => (
              <li key={plan.title} className="flex flex-col gap-1 md:gap-2">
                <h3 className="text-2xl leading-tight md:text-3xl">{plan.title}</h3>
                <p className="leading-snug text-muted-foreground md:text-lg">{plan.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ways" className="on-pink scroll-mt-16 bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:gap-12 md:px-8 md:py-24">
          <h2 className="text-center text-4xl leading-none md:text-6xl">Three ways to help</h2>
          <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
            {ways.map(way => (
              <li
                key={way.title}
                className="grid grid-cols-[8rem_1fr] items-center gap-5 md:flex md:flex-col md:items-start"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl md:aspect-square">
                  <Image
                    src={way.photo.src}
                    alt={way.photo.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 8rem"
                    className="object-cover"
                    style={{ objectPosition: way.photo.position }}
                  />
                </div>
                <div className="flex flex-col items-start gap-3 md:grow">
                  <h3 className="text-3xl leading-none md:text-4xl">{way.title}</h3>
                  <p className="leading-snug md:grow md:text-lg">{way.body}</p>
                  {way.action}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-2">
        <div className="relative aspect-square md:aspect-[4/3]">
          <Image
            src="/photos/about-group.jpg"
            alt="A big group of walkers cheering together on the grass"
            fill
            sizes="50vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        <div className="relative aspect-square md:aspect-[4/3]">
          <Image
            src="/photos/walk-rain-3.jpg"
            alt="Walkers dancing in the rain on the trail"
            fill
            sizes="50vw"
            className="object-cover object-[50%_45%]"
          />
        </div>
      </section>
    </>
  );
}
