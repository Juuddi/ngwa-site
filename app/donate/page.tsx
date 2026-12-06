import { ArrowDownIcon, CheckIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { DonationForm, GiveButton } from '@/components/donation-form';
import { JournalEntry } from '@/components/journal-entry';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { StatBar } from '@/components/stat-bar';
import { StoryGlobe } from '@/components/story-globe';
import { Button } from '@/components/ui/button';
import { campaign, getCampaignRaised } from '@/lib/donations';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteName } from '@/lib/site';
import { founder } from '@/lib/team';

// Built from NGWA's Donate page brief and the client's walkthrough: The Next Mile, the 2027 campaign.

const page = navEntry('/donate');

export const metadata: Metadata = navMetadata(page);

const ein = '39-3310169';

// TBD (client): values NGWA still has to confirm.
const tbd = {
  majorGiftsLink: `mailto:${siteEmail}`, // "Let's Talk": an email address or a calendar booking link
};

const stats = [
  { value: '4+ years', label: 'of weekly walks' },
  { value: '200+', label: 'Wednesday walks' },
  { value: '10,000+', label: 'women reached' },
  { value: '∞', label: 'connections made' },
];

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

const goals = [
  {
    title: 'A Team to Grow With',
    body: 'Supporting the people who make every walk happen.',
    items: ['Walk leader stipends', 'Our first paid team roles', 'Safety and first-aid training'],
  },
  {
    title: 'Walks Done Right',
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
    body: 'The space and tools to reach more women.',
    items: ['Our first office or workspace', 'Technology and website', 'Community outreach'],
  },
];

const costs = [
  ['City permits', ' for group gatherings in public spaces'],
  ['Liability insurance', ' for every event'],
  ['Legal and accounting fees', ' to stay a compliant nonprofit'],
  ['Software subscriptions', ' to email you, manage RSVPs and process donations'],
  ['Website hosting and development', ' to keep everything running'],
] as const;

// TBD (client): impact descriptions will be matched to final real costs. Amounts match the form's presets.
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

const quotes = [
  {
    quote:
      'I didn’t have any friends when I moved to Austin. One year later, these girls are my best friends, and I even met my roommate through the walks.',
    by: 'Jackie, 25',
  },
  {
    quote:
      'I’m very shy when it comes to making friends. For as long as I’d lived here, I felt very alone. Honestly, now I don’t.',
    by: 'Ams, 24',
  },
  {
    quote:
      'I went alone, and it was so fun to just start chatting and meet people from all different walks of life, from all over the country and the world.',
    by: 'Maddie, 23',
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
        title="Thousands of women found their people here. We’re just getting started."
        image={{ src: '/photos/hero-donate.jpg' }}
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          Since 2022, {siteName} has brought <strong className="text-cream">more than 10,000 women</strong> together,
          every single Wednesday, led entirely by volunteers. In 2027, we&apos;re raising{' '}
          <strong className="text-cream">{usd(campaign.goal)}</strong> to build the team and support that will carry
          this community into its next chapter.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="xl" render={<a href="#give" />} nativeButton={false}>
            Walk the next mile with us <ArrowDownIcon data-icon="inline-end" />
          </Button>
          <Button size="xl" variant="onDark" render={<a href="#founding" />} nativeButton={false}>
            Become a Founding Partner
          </Button>
        </div>
      </PageHero>

      <section className="on-pink bg-pink text-charcoal">
        <StatBar stats={stats} className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-16" />
      </section>

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionIntro eyebrow="Where we are" title="Built by volunteers. Ready for more." />
          <figure className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <Photo
                src="/photos/alumni-06.jpg"
                alt="Five volunteers smiling together before a walk"
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="aspect-[4/5]"
              />
              <Photo
                src="/photos/donate-volunteers-night.jpg"
                alt="Volunteers cheering on a night walk"
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="aspect-[4/5]"
              />
            </div>
            <figcaption className="eyebrow text-muted-foreground">
              Some of the volunteers who make every walk happen.
            </figcaption>
          </figure>
        </div>
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Every weekly walk, every event and every friendship that&apos;s started here has been made possible by a{' '}
            <strong className="text-foreground">volunteer team</strong>, without a full-time staff or an office of our
            own. In 2025, we became an official <strong className="text-foreground">501(c)(3) nonprofit</strong>.
          </p>
          <p>
            And the community keeps growing.{' '}
            <strong className="text-foreground">
              New walkers, new followers and new supporters find us every single week.
            </strong>{' '}
            To keep up with that growth, and to keep these walks going strong, we need support.
          </p>
          <p className="mt-2 font-heading text-3xl leading-tight text-foreground md:text-4xl">
            Your gift helps a <span className="text-berry dark:text-pink">movement</span> built by volunteers become an
            organization{' '}
            <span className="underline decoration-pink decoration-4 underline-offset-8">built to last.</span>
          </p>
        </div>
      </Section>

      <Section
        id="founding"
        className="bg-charcoal text-cream"
        innerClassName="grid items-start gap-12 lg:grid-cols-2 lg:gap-20"
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <p className="eyebrow text-pink">Founding opportunities</p>
            <h2 className="text-5xl leading-[0.98] md:text-7xl">
              Be the reason we <span className="text-pink">take off.</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-cream/75">
              This is a rare opportunity to be part of {siteName}&apos;s story from the very beginning, and to{' '}
              <strong className="text-cream">help shape where it goes next</strong>. Our founding supporters will be the
              people and partners who helped a weekly walk in Austin grow into something much bigger.
            </p>
          </div>
          <Photo
            src="/photos/donate-founding.jpg"
            alt="A crowd of walkers crossing the bridge at sunset"
            sizes="(min-width: 1024px) 45vw, 100vw"
            position="50% 70%"
            className="aspect-[4/3] w-full"
          />
        </div>
        <div className="flex flex-col gap-6 rounded-[2rem] bg-cream/5 p-5 md:p-8">
          {founding.map(level => (
            <div key={level.title} className="flex flex-col gap-4 rounded-3xl p-6 ring-1 ring-cream/15 md:p-8">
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
          <p className="px-1 text-lg font-semibold">
            Interested in a founding gift, a corporate partnership, stock, or giving through a Donor-Advised Fund?
          </p>
          <div className="px-1">
            <Button size="xl" render={<a href={tbd.majorGiftsLink} />} nativeButton={false}>
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </Section>

      <Section innerClassName="items-center text-center">
        <div className="flex flex-col items-center gap-4">
          <p className="eyebrow text-berry dark:text-pink">Where your gift goes</p>
          <h2 className="text-7xl leading-none text-berry md:text-9xl dark:text-pink">{usd(campaign.goal)}</h2>
          <p className="text-lg text-muted-foreground">Our 2027 goal. Here&apos;s what it makes possible:</p>
        </div>
        {raised !== null && (
          <div className="flex w-full max-w-2xl flex-col gap-3">
            <p className="font-heading text-2xl md:text-3xl">
              {usd(raised)} <span className="text-muted-foreground">raised of {usd(campaign.goal)}</span>
            </p>
            <div
              role="progressbar"
              aria-label="Raised toward the 2027 goal"
              aria-valuemin={0}
              aria-valuemax={campaign.goal}
              aria-valuenow={raised}
              className="h-4 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-pink"
                style={{ width: `${Math.min(100, (raised / campaign.goal) * 100)}%` }}
              />
            </div>
          </div>
        )}
        <ul className="grid w-full gap-5 text-left md:grid-cols-3">
          {goals.map(goal => (
            <li
              key={goal.title}
              className="flex flex-col gap-3 rounded-3xl border-t-4 border-berry bg-card p-7 ring-1 ring-border dark:border-pink"
            >
              <h3 className="text-3xl">{goal.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{goal.body}</p>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-lg">
                {goal.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div>
          <Button size="xl" render={<a href="#give" />} nativeButton={false}>
            Walk the next mile with us
          </Button>
        </div>
      </Section>

      <Section className="bg-muted">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-card p-5 ring-1 ring-border md:p-10">
          <Photo
            src="/photos/donate-free-to-walk.jpg"
            alt="Hundreds of women waving in a park under the Austin skyline"
            sizes="(min-width: 1280px) 76rem, 100vw"
            position="50% 70%"
            className="aspect-[2/1] w-full md:aspect-[21/9]"
          />
          <div className="flex flex-col gap-8 md:px-4 md:pb-4">
            <SectionIntro title="Free to walk. Always.">
              <p>
                It&apos;s important to us that our walks stay free, so{' '}
                <strong className="text-foreground">cost is never a barrier</strong> for any woman who wants to show up.
                But keeping them free takes real resources. Most people are surprised to learn that a free walk
                requires:
              </p>
            </SectionIntro>
            <ul className="flex flex-col gap-4 text-lg">
              {costs.map(([lead, rest]) => (
                <li key={lead} className="flex gap-3">
                  <CheckIcon aria-hidden className="mt-1 size-5 shrink-0 text-berry dark:text-pink" />
                  <span>
                    <strong>{lead}</strong>
                    {rest}
                  </span>
                </li>
              ))}
            </ul>
            <p className="font-heading text-3xl md:text-4xl">
              Your gift keeps our walks free for every woman who needs them.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro eyebrow="Gift amounts" title="Choose your impact" />
        <ul className="grid gap-3 lg:grid-cols-2">
          {gifts.map(gift => (
            <li key={gift.amount}>
              <GiveButton amount={gift.amount} className={tile}>
                <span className="w-28 shrink-0 font-heading text-4xl">{usd(gift.amount)}</span>
                <span className="text-lg leading-snug">{gift.impact}</span>
              </GiveButton>
            </li>
          ))}
          <li className="lg:col-span-2">
            <a href="#founding" className={tile}>
              <span className="w-28 shrink-0 font-heading text-4xl md:w-40">$10,000+</span>
              <strong className="text-lg leading-snug">Become a Founding Circle member</strong>
            </a>
          </li>
        </ul>
        <p className="text-lg">
          <strong>Give monthly:</strong>{' '}
          <GiveButton amount={10} monthly className="underline decoration-2 underline-offset-4">
            $10/month
          </GiveButton>{' '}
          walks alongside us all year long.
        </p>
      </Section>

      <Section className="bg-muted" innerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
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

      <Section className="on-pink bg-pink text-charcoal" innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <h2 className="text-5xl leading-[0.98] md:text-7xl">A world where no girl walks alone.</h2>
          <figure className="flex flex-col gap-6">
            <StoryGlobe connections className="mx-auto w-full max-w-md" />
            <figcaption className="eyebrow">Women from all over the world, finding their people in Austin.</figcaption>
          </figure>
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed">
          <p>
            Every week, we welcome new women into our community. We watch friendships form, hear stories of women
            finding their people, and receive messages from those whose lives have changed because of this space.
          </p>
          <ul className="grid gap-3 sm:grid-cols-3">
            {quotes.map(q => (
              <li key={q.by}>
                <figure className="flex h-full flex-col justify-between gap-4 rounded-3xl bg-cream/40 p-5">
                  <blockquote className="text-base leading-relaxed italic">&ldquo;{q.quote}&rdquo;</blockquote>
                  <figcaption className="eyebrow">{q.by}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p>
            It&apos;s a constant reminder of why this work matters and why we&apos;re so intentional about the future of
            this organization.
          </p>
          <p>
            <strong>We already bring together women from all over the world</strong>: women who just moved to Austin
            from across the country, from abroad, or who are building a brand-new life far from home.
          </p>
          <p>
            Our hope is to create opportunities for women to experience this same sense of connection and belonging{' '}
            <strong>far beyond Austin</strong>. In cities across the country and, one day,{' '}
            <strong>around the world</strong>.
          </p>
          <p className="font-heading text-3xl leading-tight md:text-4xl">
            We&apos;re committed to building an organization capable of bringing that vision to life, and we&apos;d love
            for you to be part of it.
          </p>
          <div>
            <Button size="xl" variant="onPink" render={<a href="#give" />} nativeButton={false}>
              Walk the next mile with us
            </Button>
          </div>
        </div>
      </Section>

      <Section id="give" className="bg-muted" innerClassName="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionIntro eyebrow="Donate" title="Help us build what’s next." />
          <Photo
            src="/photos/donate-give.jpg"
            alt="A walker smiling in the crowd at the two-year anniversary walk"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="hidden aspect-[4/5] w-full max-w-sm lg:block"
          />
        </div>
        <div className="flex flex-col gap-5">
          <DonationForm />
          <p className="text-sm text-muted-foreground">
            {siteName} is a registered 501(c)(3) nonprofit. EIN: {ein}. Your gift is tax-deductible to the extent
            allowed by law.
          </p>
        </div>
      </Section>

      <section className="px-5 py-16 text-center md:py-20">
        <p className="mx-auto max-w-3xl font-heading text-2xl leading-snug md:text-3xl">
          Every Wednesday, 10,000 women and counting have chosen to put their phones down and show up for each other.
        </p>
        <p className="mt-4 font-heading text-2xl text-berry md:text-3xl dark:text-pink">
          Thank you for showing up for them.
        </p>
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
