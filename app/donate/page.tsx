import { ArrowDownIcon, CheckIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { DonationForm, GiveButton } from '@/components/donation-form';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { StatBar } from '@/components/stat-bar';
import { Button } from '@/components/ui/button';
import { campaign, getCampaignRaised } from '@/lib/donations';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteName } from '@/lib/site';
import { founder } from '@/lib/team';

// Built from NGWA's Donate page brief: the end-of-year 2026 / 2027 Foundation campaign.

const page = navEntry('/donate');

export const metadata: Metadata = navMetadata(page);

const ein = '39-3310169';

// TBD (client): values NGWA still has to confirm.
const tbd = {
  majorGiftsLink: `mailto:${siteEmail}`, // "Let's Talk": an email address or a calendar booking link
};

// TBD (client): confirm the exact walk count, and keep "never cancelled" only if it is true.
const stats = [
  { value: '4.5 years', label: 'of weekly walks' },
  { value: '230+', label: 'Wednesdays, never cancelled' },
  { value: '10,000+', label: 'women reached' },
  { value: '$0', label: 'in operating funding' },
];

// TBD (client): all amounts are working estimates. They must add up to campaign.goal.
const budget = [
  {
    amount: 40_000,
    title: 'Leadership & Staffing',
    body: 'A modest salary for our founder, so leading this organization stops being an unpaid second job.',
  },
  {
    amount: 12_000,
    title: 'Walk Leader Stipends',
    body: 'Paying the women who lead our walks every week, rain or shine. They’ve done it for free long enough.',
  },
  {
    amount: 12_000,
    title: 'A Home Base',
    body: 'Our first office or workspace. No more kitchen floors. A place to plan, meet and grow.',
  },
  {
    amount: 8_000,
    title: 'Legal, Accounting & Compliance',
    body: 'An accountant, a lawyer, annual nonprofit filings. The unglamorous work that keeps us trustworthy and protected.',
  },
  {
    amount: 8_000,
    title: 'Technology & Website',
    body: 'Website development, domains, email and donor software, design tools. The digital backbone of everything we do.',
  },
  {
    amount: 7_000,
    title: 'Event Permits & Insurance',
    body: 'City permits and liability insurance so every walk is legal, safe and covered.',
  },
  {
    amount: 5_000,
    title: 'Safety & Training',
    body: 'CPR/first-aid certification and training for walk leaders.',
  },
  { amount: 5_000, title: 'Community Outreach', body: 'Reaching more women who need this community.' },
  {
    amount: 3_000,
    title: 'Equipment & Materials',
    body: 'First-aid kits, signage, walk leader gear and supplies for team meetings.',
  },
];

const costs = [
  ['City permits', ' for group gatherings in public spaces'],
  ['Liability insurance', ' for every event'],
  ['Legal and accounting fees', ' just to stay a compliant nonprofit'],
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

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const tile =
  'flex items-baseline gap-5 rounded-3xl bg-card p-5 ring-1 ring-border transition-colors hover:bg-pink hover:text-charcoal md:p-6';

export default async function DonatePage() {
  const raised = await getCampaignRaised();

  return (
    <>
      <PageHero
        eyebrow="The 2027 Foundation campaign"
        title="10,000+ women have walked with us. We’ve never had an operating budget."
        image={{ src: '/photos/hero-donate.jpg' }}
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          For 4.5 years, {siteName} has hosted a free walk{' '}
          <strong className="text-cream">every single Wednesday</strong>, with no salaries, no office and no funding.
          Now we&apos;re raising <strong className="text-cream">$100,000 to build the foundation for 2027</strong> and
          everything that comes after.
        </p>
        <div>
          <Button size="xl" render={<a href="#give" />} nativeButton={false}>
            Donate now <ArrowDownIcon />
          </Button>
        </div>
      </PageHero>

      <section className="on-pink bg-pink text-charcoal">
        <StatBar stats={stats} className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-16" />
      </section>

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="Behind the curtain" title="What you don’t see from the outside" />
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            From the outside, it looks like we have a full staff, an office and a budget.{' '}
            <strong className="text-foreground">We don&apos;t.</strong>
          </p>
          <p>
            What we have is a <strong className="text-foreground">team of volunteers</strong> who give their evenings
            and weekends. We have a founder who has{' '}
            <strong className="text-foreground">personally funded this organization from her own savings</strong> to
            keep it going. And we&apos;ve built this whole thing{' '}
            <strong className="text-foreground">on our kitchen floors, on our personal laptops</strong>, because we
            believed it mattered too much to stop.
          </p>
          <p>
            We became an official <strong className="text-foreground">501(c)(3) nonprofit in 2025</strong>. Brand
            partnerships have helped, but they don&apos;t cover what it takes to run a real organization.
          </p>
          <p className="font-heading text-3xl leading-tight text-foreground md:text-4xl">
            This isn&apos;t a story about struggling. It&apos;s a story about what&apos;s been built with nothing, and
            what comes next.
          </p>
        </div>
      </Section>

      <Section className="bg-muted" innerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Photo
          src={founder.photo}
          alt={founder.name}
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="aspect-[4/5] w-full max-w-sm"
        />
        <figure className="flex flex-col gap-6">
          <blockquote className="font-heading text-2xl leading-snug md:text-3xl">
            &ldquo;I started {siteName} because I wanted women to feel safe, seen and connected. I never expected 10,000
            of them to show up. For four years I&apos;ve done whatever it took to keep the walks going, including
            emptying my own savings. I don&apos;t regret a dollar of it. But a movement can&apos;t run on one
            person&apos;s bank account forever. 2027 is the year we build something that lasts, and I&apos;d love for
            you to be part of it.&rdquo;
          </blockquote>
          <figcaption className="eyebrow">
            {founder.name}, {founder.role}
          </figcaption>
        </figure>
      </Section>

      <Section>
        <SectionIntro eyebrow="Where every dollar goes" title={`Our 2027 Foundation: ${usd(campaign.goal)}`}>
          <p>
            We know exactly where every dollar goes. Here&apos;s what it costs to turn a passion project into a lasting
            organization:
          </p>
        </SectionIntro>
        {raised !== null && (
          <div className="flex flex-col gap-3">
            <p className="font-heading text-3xl md:text-4xl">
              {usd(raised)} <span className="text-muted-foreground">raised of {usd(campaign.goal)}</span>
            </p>
            <div
              role="progressbar"
              aria-label="Raised toward the 2027 Foundation goal"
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
        <dl className="flex flex-col border-t border-border">
          {budget.map(line => (
            <div
              key={line.title}
              className="grid gap-x-10 gap-y-2 border-b border-border py-6 md:grid-cols-[12rem_1fr]"
            >
              <dd className="font-heading text-4xl text-berry md:text-5xl dark:text-pink">{usd(line.amount)}</dd>
              <dt className="flex flex-col gap-1">
                <span className="font-heading text-2xl">{line.title}</span>
                <span className="leading-relaxed text-muted-foreground">{line.body}</span>
              </dt>
            </div>
          ))}
          <div className="grid items-baseline gap-x-10 gap-y-2 py-6 md:grid-cols-[12rem_1fr]">
            <dd className="font-heading text-4xl md:text-5xl">{usd(campaign.goal)}</dd>
            <dt className="font-heading text-2xl">Total 2027 Foundation goal</dt>
          </div>
        </dl>
        <div>
          <Button size="xl" render={<a href="#give" />} nativeButton={false}>
            Fund the foundation <ArrowDownIcon />
          </Button>
        </div>
      </Section>

      <Section className="bg-muted">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-card p-8 ring-1 ring-border md:p-14">
          <SectionIntro title="Wait, that costs money?">
            <p>Most people are surprised to learn that a free walk requires:</p>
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
          <p className="font-heading text-3xl md:text-4xl">Free for her. Not free to run.</p>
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
            <a href="#founding-circle" className={tile}>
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

      <Section className="on-pink bg-pink text-charcoal" innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <h2 className="text-5xl leading-[0.98] md:text-7xl">Stability first. Then we grow.</h2>
        <div className="flex flex-col gap-5 text-lg leading-relaxed">
          <p>
            Right now, all of our energy goes into <strong>keeping the walks going</strong>. When the basics are funded,
            that energy can go toward <strong>growing the mission</strong>.
          </p>
          <p>
            A stable foundation is what lets us start{' '}
            <strong>exploring new cities, new programs and new ways to reach women</strong> who need this community. We
            won&apos;t promise what we can&apos;t deliver yet. But we know this:{' '}
            <strong>
              everything we&apos;ve built so far was built with nothing. Imagine what we can do with a foundation.
            </strong>
          </p>
        </div>
      </Section>

      <Section
        id="founding-circle"
        className="bg-charcoal text-cream"
        innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20"
      >
        <div className="flex flex-col gap-6">
          <p className="eyebrow text-pink">Major gifts</p>
          <h2 className="text-5xl leading-[0.98] md:text-7xl">
            Join the <em>Founding Circle</em>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-cream/75">
            This is a rare chance to fund an organization <strong className="text-cream">before it takes off</strong>,
            and to be part of the story from the beginning.
          </p>
        </div>
        <div className="flex flex-col gap-6 rounded-3xl bg-cream/10 p-8 md:p-10">
          <p className="text-lg">
            Founding Circle members (<strong>gifts of $10,000+</strong>) receive:
          </p>
          <ul className="flex flex-col gap-3 text-lg text-cream/85">
            <li>A personal conversation with our founder</li>
            <li>
              Recognition as a founding supporter <em>(optional)</em>
            </li>
            <li>Annual impact updates on exactly what your gift built</li>
          </ul>
          <p className="font-semibold">
            Interested in a larger gift, stock donation or giving through a Donor-Advised Fund?
          </p>
          <div>
            <Button size="xl" render={<a href={tbd.majorGiftsLink} />} nativeButton={false}>
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </Section>

      <Section id="give" className="bg-muted" innerClassName="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="Donate" title="Help us build what’s next." />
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
