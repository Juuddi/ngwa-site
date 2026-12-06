import { ArrowDownIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { DonationForm } from '@/components/donation-form';
import { handwriting, JournalEntry } from '@/components/journal-entry';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { StoryGlobe } from '@/components/story-globe';
import { Button } from '@/components/ui/button';
import { campaign, getCampaignRaised } from '@/lib/donations';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteName } from '@/lib/site';
import { founder } from '@/lib/team';
import { cn } from '@/lib/utils';

// Built from NGWA's Donate page brief and the client's walkthrough: The Next Mile, the 2027 campaign.

const page = navEntry('/donate');

export const metadata: Metadata = navMetadata(page);

const ein = '39-3310169';

// TBD (client): values NGWA still has to confirm.
const tbd = {
  majorGiftsLink: `mailto:${siteEmail}`, // "Let's Talk": an email address or a calendar booking link
};

// The two founding gift levels. A bullet set to null is still bracketed in the client's copy and stays hidden.
const founding = [
  {
    amount: '$100,000',
    title: 'Founding Partner',
    summary:
      'One partner. One year. One shared mission. Fund our full 2027 campaign as an individual, family, foundation or company.',
    perks: [
      <>
        Recognition as the <strong className="text-cream">Founding Partner of {siteName}</strong> throughout 2027
      </>,
      <>
        <strong className="text-cream">A co-created 2027 initiative:</strong> we&apos;ll design a mission-aligned event
        or program together, built around your goals and our community
      </>,
      null, // TBD (client): "Recognition at our walks, on our website and in our communications"
      <>A direct line to our founder as we plan what&apos;s next</>,
    ],
  },
  {
    amount: '$10,000+',
    title: 'Founding Circle',
    summary: 'A small, invite-only group of supporters who help us reach our 2027 goal.',
    perks: [
      <>
        An invitation to our <strong className="text-cream">annual Founding Circle celebration</strong>, a private
        gathering with our team and fellow founding supporters
      </>,
      <>
        A seat at our <strong className="text-cream">yearly Founding Circle roundtable</strong> to share your
        perspective as we plan the year ahead
      </>,
      <>First look at new walks, cities and initiatives before they&apos;re announced</>,
      <>
        Recognition as a founding supporter <em>(optional)</em>
      </>,
    ],
  },
];

// From the Support Us draft's milestone strip, left to right.
const milestones = [
  { when: 'Aug 2022', text: 'Our first walk, and a group of brave strangers showed up' },
  { when: '4 years', text: 'of free walks, every single Wednesday' },
  { when: '2025', text: 'Became an official 501(c)(3) nonprofit', done: true },
  { when: '2026', text: 'Secured full ownership of the NGWA trademark', done: true }, // TBD (client): confirm the year
  { when: 'Next', text: 'Our first paid roles and fully funded operations', next: true },
];

// Where we are: three quick facts between the volunteer photos.
const facts = [
  { value: '4+ years', label: 'of Wednesday walks' },
  { value: '100%', label: 'volunteer-led' },
  { value: '501(c)(3)', label: 'nonprofit since 2025' },
];

const goals = [
  {
    title: 'A Team to Grow With',
    photo: { src: '/photos/donate-goal-team.jpg', alt: 'Volunteers at the NGWA tent' },
    body: 'Supporting the people who make every walk happen.',
    items: ['Walk leader stipends', 'Our first paid team roles', 'Safety and first-aid training'],
  },
  {
    title: 'Walks Done Right',
    photo: { src: '/photos/walk-check-in.jpg', alt: 'Walkers gathering at check-in' },
    body: 'Keeping every walk safe, legal and covered.',
    items: [
      'Legal, accounting and compliance',
      'City event permits',
      'Liability insurance',
      'Equipment and walk materials',
    ],
  },
  {
    title: 'Room to Grow',
    photo: {
      src: '/photos/donate-goal-table.jpg',
      alt: 'Three women talking around a café table, NGWA pink bags in front of them',
    },
    body: 'The space and tools to reach more women.',
    items: ['Our first office or workspace', 'Technology and website', 'Community outreach'],
  },
];

// TBD (client): impact descriptions will be matched to final real costs. These are the form's preset amounts.
const gifts = [
  { amount: 52, impact: '$1 for every Wednesday walk of 2027' },
  { amount: 100, impact: 'Covers permit fees for a month of walks' },
  { amount: 250, impact: 'Provides first-aid kits and gear for our walk leaders' },
  { amount: 500, impact: 'Funds a walk leader’s stipend for a season' },
  { amount: 1000, impact: 'Covers a full year of essential software' },
  { amount: 5000, impact: 'Covers our legal and compliance needs for the year' },
];

const note = {
  entries: [
    `I started ${siteName} because I wanted women to feel safe, seen and connected. I never expected more than 10,000 of them to show up.`,
    'This community has grown beyond anything I imagined, built by an incredible team of volunteers who show up every single week.',
    'Now it’s time to build the team and support this community deserves, so we can reach more women in more places. I’d love for you to be part of it.',
  ],
  signoff: 'xo, Maddie',
};

// Adapted from walkers' Instagram responses (Testimonials sheet). Shortened, first names only.
const quotes = [
  {
    quote:
      'I didn’t have any friends when I moved to Austin. One year later, these girls are my best friends, and I even met my roommate through the walks.',
    by: 'Jackie, 25',
  },
  {
    quote:
      'I almost turned around and went home. I’m shy, and for as long as I’d lived here I felt very alone. Honestly, now I don’t.',
    by: 'Ams, 24',
  },
  {
    quote:
      'I work remotely, just moved here and felt lonely. I came to my first walk alone and nervous. It’s been the best thing I’ve found in Austin.',
    by: 'Samantha, 22',
  },
  {
    quote:
      'I moved across the country knowing no one. The women I met here are my go-tos now, people I can be myself around. A home away from home.',
    by: 'Carissa, 24',
  },
  {
    quote:
      'I came my very first week in Austin, feeling lonely and isolated. So many friendly faces and kind smiles greeted me. I felt welcomed right away.',
    by: 'Natalie',
  },
  {
    quote:
      'Walking in alone was intimidating, but it’s so fun to just start chatting with women from all different walks of life, from all over the world.',
    by: 'Lauren, 23',
  },
  {
    quote:
      'I brought a friend who was visiting Austin. She had so much fun that she’s now looking for walks like this in her own city.',
    by: 'Jules, 26',
  },
  {
    quote:
      'Everyone introduced themselves and shared something about who they are. It felt empowering. I could have walked up to anyone and started talking.',
    by: 'Jess, 22',
  },
  {
    quote:
      'This was the number one thing I wanted to do when I moved to Austin. Everyone made an effort to get to know each other.',
    by: 'Abbie, 23',
  },
  {
    quote: 'My first walk, my friend and I met a girl we still hang out with today. I love how welcoming everyone is.',
    by: 'Gabby, 26',
  },
  {
    quote: 'I’ve only been here a year and a half. These walks made me feel like part of the local community.',
    by: 'Paige, 26',
  },
];

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const tile =
  'flex items-baseline gap-5 rounded-3xl bg-card p-5 ring-1 ring-border transition-colors hover:bg-pink hover:text-charcoal md:p-6';

export default async function DonatePage() {
  const raised = await getCampaignRaised();

  return (
    <>
      <PageHero
        eyebrow="The Next Mile · Our 2027 campaign"
        title={<span className="block text-[clamp(3rem,6.5vw,5.75rem)]">We’re just getting started.</span>}
        tone="light"
        aside={
          <figure className="flex flex-col items-center gap-4 text-center">
            <div className="relative w-full max-w-[18rem] sm:max-w-sm lg:max-w-md">
              <StoryGlobe connections className="relative w-full" />
              {stars.map(([left, top, size, delay]) => (
                <svg
                  key={`${left}-${top}`}
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="absolute fill-[#ffd23f] drop-shadow-[0_0_6px_rgb(255_210_63/0.7)] motion-safe:animate-[guide-twinkle_2.4s_ease-in-out_infinite]"
                  style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
                >
                  <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
                </svg>
              ))}
            </div>
            <div className="flex flex-col items-center gap-5">
              <figcaption className="font-heading text-2xl leading-tight text-charcoal/55 md:text-3xl">
                We&apos;re working towards
                <span className="block text-charcoal">
                  a world where no girl walks <em>alone</em>.
                </span>
              </figcaption>
              <div
                className={cn(
                  'relative max-w-xl -rotate-1 bg-[#fff3b0] px-6 pt-5 pb-4 text-left text-base leading-snug text-charcoal shadow-[0_18px_30px_-18px_rgb(43_37_32/0.55)]',
                  handwriting.className
                )}
              >
                <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-pink/40" />
                <p>
                  Women come to walk with us from all over the world. Some just moved to Austin, some are visiting from
                  abroad, and some relocated from across the States. Women building a brand-new life far from home find
                  a safe landing place with us.
                </p>
              </div>
            </div>
          </figure>
        }
      >
        <p className="max-w-2xl text-xl leading-relaxed text-charcoal/75">
          Since 2022, {siteName} has brought <strong className="text-charcoal">more than 10,000 women</strong> together,
          every single Wednesday, led entirely by volunteers. In 2027, we&apos;re raising{' '}
          <strong className="text-charcoal">{usd(campaign.goal)}</strong> to build the team and support that will carry
          this community into its next chapter.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="xl" render={<a href="#give" />} nativeButton={false}>
            Walk the next mile with us <ArrowDownIcon data-icon="inline-end" />
          </Button>
          <Button size="xl" variant="outline" render={<a href="#founding" />} nativeButton={false}>
            Become a Founding Partner
          </Button>
        </div>
      </PageHero>

      <Section innerClassName="gap-8 py-12 lg:gap-10 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-berry dark:text-pink">Where we are</p>
            <h2 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.98]">Big dreams ahead.</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              We&apos;ve seen what happens when women find their people here. Now we&apos;re building toward the same{' '}
              <strong className="text-foreground">connection, belonging and safety</strong> in cities across the country
              and around the world.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 border-t border-border pt-5">
              {facts.map(f => (
                <div key={f.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-sm leading-snug text-muted-foreground">{f.label}</dt>
                  <dd className="order-1 font-heading text-2xl leading-none whitespace-nowrap text-berry sm:text-4xl dark:text-pink">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="flex flex-col items-center gap-3">
            <div className="flex w-full max-w-[16rem] justify-center sm:max-w-sm">
              <div className="w-[52%] -rotate-4 bg-card p-1.5 pb-2.5 shadow-[0_14px_24px_-14px_rgb(43_37_32/0.45)] ring-1 ring-border">
                <Photo
                  src="/photos/alumni-06.jpg"
                  alt="Five volunteers smiling together before a walk"
                  sizes="(min-width: 1024px) 12vw, 45vw"
                  className="aspect-[4/5] w-full rounded-none"
                />
              </div>
              <div className="relative mt-8 -ml-[12%] w-[52%] rotate-3 bg-card p-1.5 pb-2.5 shadow-[0_14px_24px_-14px_rgb(43_37_32/0.45)] ring-1 ring-border">
                <Photo
                  src="/photos/donate-volunteers-night.jpg"
                  alt="Volunteers cheering on a night walk"
                  sizes="(min-width: 1024px) 12vw, 45vw"
                  className="aspect-[4/5] w-full rounded-none"
                />
              </div>
            </div>
            <figcaption className={cn('text-lg text-charcoal/80 dark:text-cream/80', handwriting.className)}>
              the volunteers behind every walk ♡
            </figcaption>
          </figure>
        </div>
        <p className="max-w-5xl font-heading text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.1] text-foreground">
          Your gift helps a <span className="text-berry dark:text-pink">movement</span> built by volunteers become an
          organization <span className="underline decoration-pink decoration-4 underline-offset-8">built to last.</span>
        </p>
      </Section>

      <Section
        id="give"
        className="bg-muted"
        innerClassName="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
      >
        <div className="flex flex-col gap-8 lg:sticky lg:top-28">
          <SectionIntro eyebrow="Donate" title="Choose your impact">
            <p>
              Pick an amount to see what it makes possible, or enter your own. Every gift goes straight to keeping our
              walks free, safe and growing.
            </p>
          </SectionIntro>
          <Photo
            src="/photos/donate-give.jpg"
            alt="A walker smiling in the crowd at the two-year anniversary walk"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="hidden aspect-[4/5] w-full max-w-sm lg:block"
          />
        </div>
        <div className="flex flex-col gap-5">
          <DonationForm impacts={gifts} />
          <a href="#founding" className={tile}>
            <span className="w-28 shrink-0 font-heading text-3xl md:w-36 md:text-4xl">$10,000+</span>
            <strong className="text-lg leading-snug">Become a Founding Circle member</strong>
          </a>
          <p className="text-sm text-muted-foreground">
            {siteName} is a registered 501(c)(3) nonprofit. EIN: {ein}. Your gift is tax-deductible to the extent
            allowed by law.
          </p>
        </div>
      </Section>

      <section id="founding" className="scroll-mt-24 bg-charcoal text-cream">
        <div className="relative isolate flex min-h-[32rem] items-end overflow-hidden md:min-h-[36rem]">
          <Image
            src="/photos/donate-founding.jpg"
            alt="A crowd of walkers crossing the bridge at sunset"
            fill
            sizes="100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: '50% 66%' }}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20"
          />
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pt-28 pb-40 md:px-8 md:pb-48">
            <p className="eyebrow text-pink">Founding opportunities</p>
            <h2 className="max-w-4xl text-5xl leading-[0.98] md:text-7xl">
              Be the reason we <span className="text-pink">take off.</span>
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-cream/85">
              This is a rare opportunity to be part of {siteName}&apos;s story from the very beginning, and to{' '}
              <strong className="text-cream">help shape where it goes next</strong>. Our founding supporters will be the
              people and partners who helped a weekly walk in Austin grow into something much bigger.
            </p>
          </div>
        </div>
        <div className="relative z-10 mx-auto -mt-28 flex w-full max-w-7xl flex-col gap-8 px-5 pb-20 md:-mt-32 md:px-8 lg:pb-28">
          <div className="grid gap-5 md:grid-cols-2">
            {founding.map(level => (
              <div
                key={level.title}
                className="flex flex-col gap-4 rounded-3xl bg-charcoal p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] ring-1 ring-cream/15 md:p-8"
              >
                <p className="text-4xl font-medium text-pink md:text-5xl">{level.amount}</p>
                <h3 className="text-3xl">{level.title}</h3>
                <p className="leading-relaxed text-cream/70">{level.summary}</p>
                <ul className="flex list-disc flex-col gap-3 pl-5 leading-relaxed text-cream/80">
                  {level.perks.filter(Boolean).map((perk, i) => (
                    <li key={i}>{perk}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start gap-4 rounded-3xl bg-cream/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-2xl text-lg font-semibold">
              Interested in a founding gift, a corporate partnership, stock, or giving through a Donor-Advised Fund?
            </p>
            <Button size="xl" render={<a href={tbd.majorGiftsLink} />} nativeButton={false}>
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </section>

      <Section innerClassName="gap-10 pt-12 lg:gap-12 lg:pt-16">
        <ol aria-label="The journey so far" className="relative grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-5">
          <span
            aria-hidden
            className="absolute top-[0.3rem] right-0 left-0 hidden h-px bg-gradient-to-r from-berry/60 via-pink/60 to-pink/20 sm:block"
          />
          {milestones.map(m => (
            <li key={m.text} className="relative flex flex-col gap-1.5">
              <span
                aria-hidden
                className={cn(
                  'relative size-2.5 rounded-full',
                  m.next ? 'border border-dashed border-pink bg-background' : 'bg-berry dark:bg-pink'
                )}
              />
              <p
                className={cn('font-heading text-lg leading-none', m.next ? 'text-pink' : 'text-berry dark:text-pink')}
              >
                {m.when}
              </p>
              <p className="text-sm leading-snug text-muted-foreground">{m.text}</p>
            </li>
          ))}
        </ol>

        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-berry dark:text-pink">Where your gift goes</p>
            <h2 className="text-4xl leading-[1.05] md:text-5xl">
              We&apos;re committed to building an organization capable of bringing our vision to life.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              And we&apos;d love for you to be part of it. Here&apos;s what our 2027 goal makes possible.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl bg-card p-6 ring-1 ring-border md:p-8">
            <p className="eyebrow text-berry dark:text-pink">Our 2027 goal</p>
            <p className="font-heading text-5xl leading-none text-berry md:text-6xl dark:text-pink">
              {usd(campaign.goal)}
            </p>
            {raised !== null && (
              <div className="flex flex-col gap-2">
                <div
                  role="progressbar"
                  aria-label="Raised toward the 2027 goal"
                  aria-valuemin={0}
                  aria-valuemax={campaign.goal}
                  aria-valuenow={raised}
                  className="h-3 overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full bg-pink"
                    style={{
                      width: `${raised > 0 ? Math.min(100, Math.max(2, (raised / campaign.goal) * 100)) : 0}%`,
                    }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">{usd(raised)}</strong> raised so far
                </p>
              </div>
            )}
            <Button size="xl" className="w-full" render={<a href="#give" />} nativeButton={false}>
              Walk the next mile with us
            </Button>
          </div>
        </div>

        <ul className="grid w-full gap-5 text-left md:grid-cols-3">
          {goals.map(goal => (
            <li
              key={goal.title}
              className="flex flex-col overflow-hidden rounded-3xl border-t-4 border-berry bg-card ring-1 ring-border dark:border-pink"
            >
              <Photo
                src={goal.photo.src}
                alt={goal.photo.alt}
                sizes="(min-width: 768px) 30vw, 100vw"
                className="aspect-[16/10] w-full rounded-none"
              />
              <div className="flex flex-col gap-3 p-7">
                <h3 className="text-3xl">{goal.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{goal.body}</p>
                <ul className="flex list-disc flex-col gap-2 pl-5 text-lg">
                  {goal.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section className="relative isolate overflow-hidden bg-charcoal text-cream">
        <Image
          src="/photos/donate-free-to-walk.jpg"
          alt="Hundreds of women waving in a park under the Austin skyline"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: '50% 70%' }}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/75 to-charcoal/30 lg:bg-gradient-to-r lg:from-charcoal/90 lg:via-charcoal/70 lg:to-charcoal/40"
        />
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pt-40 pb-16 md:px-8 md:pt-56 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16 lg:pt-28 lg:pb-24">
          <h2 className="flex flex-col">
            <span className="text-[clamp(9rem,24vw,19rem)] leading-[0.8] text-pink">$0</span>
            <span className="mt-4 text-4xl leading-[1.02] md:text-5xl">
              The cost to walk with us.
              <br />
              Always.
            </span>
          </h2>
          <div className="flex flex-col gap-5 lg:pb-2">
            <p className="text-lg leading-relaxed text-cream/85">
              It&apos;s important to us that <strong className="text-cream">cost is never a barrier</strong> for any
              woman who wants to show up. No sign-up fee, no membership, no catch.
            </p>
            <p className="font-heading text-2xl leading-tight md:text-3xl">
              Your gift keeps our walks free for every woman who needs them.
            </p>
            <p className="text-lg leading-relaxed text-cream/85">
              Every Wednesday, 10,000 women and counting have chosen to put their phones down and show up for each
              other.
            </p>
            <p className="font-heading text-2xl text-pink md:text-3xl">Thank you for showing up for them.</p>
          </div>
        </div>
      </section>

      <Section innerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Photo
          src="/photos/donate-founder.jpg"
          alt={`${founder.name} on a walk along the trail`}
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="aspect-[4/5] w-full max-w-sm"
        />
        <figure className="flex flex-col gap-5">
          <p className="eyebrow text-berry dark:text-pink">A note from our founder</p>
          <JournalEntry entries={note.entries} signoff={note.signoff} className="rotate-1" />
          <figcaption className="eyebrow">
            {founder.name}, {founder.role}
          </figcaption>
        </figure>
      </Section>

      <section className="on-pink overflow-hidden bg-pink py-16 text-charcoal md:py-20">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:gap-12 md:px-8">
          <div className="flex items-center gap-6 md:gap-8">
            <figure className="relative w-32 shrink-0 -rotate-6 bg-cream p-2 pb-1 shadow-[0_18px_30px_-16px_rgb(43_37_32/0.6)] md:w-44">
              <Photo
                src="/photos/donate-walkers.jpg"
                alt="Walkers laughing together on a sunset walk downtown"
                sizes="11rem"
                position="50% 66%"
                className="aspect-square w-full rounded-none"
              />
              <figcaption
                className={cn(
                  'py-1 text-center text-xs whitespace-nowrap text-charcoal md:text-base',
                  handwriting.className
                )}
              >
                Wednesday crew ♡
              </figcaption>
            </figure>
            <div className="relative">
              <span
                aria-hidden
                className="absolute -top-14 -left-2 font-heading text-[7rem] leading-none text-cream/60 md:-top-20 md:text-[10rem]"
              >
                &ldquo;
              </span>
              <h2 className="relative text-4xl leading-none md:text-6xl">In their words.</h2>
              <p className={cn('relative mt-2 text-lg text-charcoal/80 md:text-xl', handwriting.className)}>
                real messages from real walkers
              </p>
            </div>
          </div>
          <p className="max-w-md text-lg leading-relaxed">
            Every week, we welcome new women into our community. These are a few of the messages they&apos;ve sent us.
          </p>
        </div>
        <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-[marquee_90s_linear_infinite] hover:[animation-play-state:paused]">
            {[false, true].map(copy => (
              <ul key={String(copy)} aria-hidden={copy || undefined} className="flex gap-4 pr-4">
                {quotes.map(q => (
                  <li key={q.by} className="w-72 shrink-0 md:w-80">
                    <figure className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-cream p-6 shadow-[0_18px_40px_-28px_rgb(43_37_32/0.6)]">
                      <blockquote className="text-lg leading-snug">&ldquo;{q.quote}&rdquo;</blockquote>
                      <figcaption className="eyebrow text-berry">{q.by}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile: keep a Donate button in reach at every scroll position (the header button covers desktop). */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-background/90 p-3 shadow-[0_-1px_0_var(--border)] backdrop-blur-md md:hidden">
        <Button size="xl" className="w-full" render={<a href="#give" />} nativeButton={false}>
          Donate now
        </Button>
      </div>
    </>
  );
}

// Twinkling stars floating around the globe and its dream bubble: [left %, top %, size px, delay s].
const stars = [
  [-4, 18, 26, 0],
  [96, -14, 20, 0.6],
  [102, 46, 28, 1.2],
  [2, 72, 18, 1.8],
  [84, 90, 22, 0.9],
  [60, -18, 14, 1.5],
  [-8, 46, 14, 2.1],
  [112, 10, 16, 0.3],
] as const;
