import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandInquiryForm } from '@/components/brand-inquiry-form';
import { Faq } from '@/components/faq';
import { Marquee } from '@/components/marquee';
import { PageHero } from '@/components/page-hero';
import { PartnerShowcase, Scale } from '@/components/partner-showcase';
import { PhoneFrame } from '@/components/phone-frame';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import type { FaqItem } from '@/lib/walks';
import { partnershipGroups } from './partnerships';

// Built from NGWA's Brand Partnerships page brief. Language rule from the brief: never "sponsor" on this
// page; say partner, partnership, brand presence, or activation.

const page = navEntry('/brand-partnerships');

export const metadata: Metadata = navMetadata(page);

// TBD (client): values NGWA still has to confirm. Anything null is left off the page until it is filled in.
const tbd = {
  startingPrice: null as string | null, // optional "Partnerships start at $[X]."
};

const brands = ['NOBULL', 'San Antonio Spurs', 'The Farmer’s Dog', 'Pepsi', 'Aston Martin F1'];

// The quick facts a brand needs: who our walkers are, in a glance.
// Same pattern as the social stats below: big number, small label.
const audience = [
  { value: '25–35', label: 'Core age range' },
  { value: '45–75+', label: 'Walkers every week' },
  { value: '100–250+', label: 'At special events' },
];

const social = [
  { value: '12.9K', label: 'Instagram followers' },
  { value: '33.7K', label: 'TikTok followers' },
  { value: '145K+', label: 'Monthly reach' },
];

// The four core ways, from simplest to most custom. `level` fills the little scale on each card.
const tiers = [
  {
    tier: 'Simple',
    level: 1,
    title: 'Product Sampling',
    body: 'Get your product into the hands of hundreds of women at one of our weekly walks: samples, swag bags or product handouts.',
    photo: '/photos/ways-sampling.jpg',
  },
  {
    tier: 'Simple+',
    level: 2,
    title: 'Brand Presence at a Weekly Walk',
    body: 'Your team shows up to a Wednesday walk with tabling, brand ambassadors and a chance to meet our community face to face.',
    photo: '/photos/ways-presence.jpg',
  },
  {
    tier: 'Elevated',
    level: 3,
    title: 'Brand-Hosted Walk',
    body: 'A walk built around your brand, from the branded experience and on-site moments to the content that comes after.',
    photo: '/photos/ways-hosted-brand-tent.jpg',
    position: 'center 68%',
  },
  {
    tier: 'Custom',
    level: 4,
    title: 'Custom Event & Activation',
    body: 'A one-of-a-kind event designed from scratch. We handle the planning, vendors and production, and our community shows up.',
    photo: '/photos/ways-custom.jpg',
  },
];

// These sit outside the scale: they pair with any of the four.
const extras = [
  {
    tier: 'Add-on',
    title: 'Content & Social',
    body: 'Social promotion and original content featuring your brand, captured at our walks and created for your channels.',
    photo: '/photos/ways-content.jpg',
  },
  {
    tier: 'Long-term',
    title: 'Multi-Walk Partnerships',
    body: 'Show up again and again. Recurring partnerships across multiple walks build real familiarity and trust with our community.',
    photo: '/photos/ways-multi-walk.jpg',
  },
];

const steps = [
  { title: 'Tell us your goals', body: 'Fill out the form below with as much or as little detail as you have.' },
  { title: 'Let’s talk', body: 'We’ll set up a call to learn about your campaign and audience.' },
  { title: 'Get a custom proposal', body: 'We’ll send a partnership plan with deliverables and pricing.' },
  // TBD (client): keep "a recap of results" only if NGWA will send partners a post-event report.
  { title: 'We bring it to life', body: 'We run the experience, and you get a recap of results.' },
];

// Carried over from the retired /sponsors page, reworded to the brief's language rule. The two questions about
// local businesses and outside events moved to the Local Partnerships page.
const faq: readonly FaqItem[] = [
  {
    q: 'What type of partners do you accept?',
    a: [
      'We are open to creative partnerships with brands that align with our mission. Reach out with your ideas or let’s brainstorm together!',
    ],
  },
  {
    q: 'I want to give product to be handed out. How can I do that?',
    a: [
      'Thanks for thinking of us! We welcome product sampling through our partnership program. If you think your brand is a fit for our community, reach out and we’ll share our partnership options.',
    ],
  },
  { q: 'Do we have to be present?', a: ['Nope! We’re happy to collaborate even if your team can’t attend in person.'] },
];

export default function BrandPartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow={page.title}
        title={
          <span className="block text-[clamp(2.6rem,5.6vw,5rem)]">
            Authentic in‑person connection. Activations with intention.
          </span>
        }
        image={{ src: '/photos/hero-sponsors.jpg', position: 'center 40%' }}
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          No Girl Walks Alone brings <strong className="text-cream">hundreds of women together each month</strong> to
          walk, talk and put their phones down. For brands, that means something rare:{' '}
          <strong className="text-cream">real, face-to-face moments with a community that genuinely shows up</strong>,
          and the digital reach to carry those moments even further.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="xl" render={<a href="#inquiry" />} nativeButton={false}>
            Partner with us <ArrowDownIcon />
          </Button>
          <Button size="xl" variant="onDark" render={<a href="#past-partnerships" />} nativeButton={false}>
            See past partnerships
          </Button>
        </div>
      </PageHero>

      <section className="bg-charcoal text-cream">
        <p className="eyebrow px-5 pt-10 text-center text-cream/70">Brands that have walked with us</p>
        <Marquee items={brands} />
      </section>

      <Section innerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="Why brands love working with us" title="More than a product handout.">
          <p>
            Some partners come to introduce a new product to our community. Others come to build brand awareness,
            connect with women in a meaningful way, or create an experience worth remembering and sharing.
          </p>
          <p>
            Whatever your objective, we create opportunities for your brand to show up authentically,{' '}
            <strong className="text-foreground">both in real life and online.</strong>
          </p>
        </SectionIntro>
        <Photo
          src="/photos/brand-why.jpg"
          alt="A walker dabs on sunscreen from a brand sample at the start of a walk"
          className="aspect-[4/5] lg:aspect-[5/6]"
        />
      </Section>

      {/* Photo-led: the headline sits in the sky above the crowd, with the numbers in the pink beneath. */}
      <Section className="on-pink bg-pink text-charcoal" innerClassName="gap-10 lg:gap-14 lg:py-20">
        <div className="relative overflow-hidden rounded-3xl text-cream">
          <Photo
            src="/photos/donate-free-to-walk.jpg"
            alt="More than a hundred walkers sit together on the grass with the Austin skyline behind them"
            sizes="(min-width: 1280px) 76rem, (min-width: 640px) 100vw, 200vw"
            position="center 60%"
            className="aspect-[4/5] rounded-none sm:aspect-[16/10] lg:aspect-[2/1]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-b from-charcoal/80 via-charcoal/45 via-35% to-transparent to-65%"
          />
          <div className="absolute inset-x-0 top-0 flex flex-col gap-4 p-6 md:gap-5 md:p-10 lg:p-14">
            <p className="eyebrow">Who you&apos;ll reach</p>
            <h2 className="text-5xl leading-[0.98] sm:text-6xl md:text-7xl xl:text-8xl">Women who show up.</h2>
          </div>
        </div>
        <dl className="grid divide-y divide-charcoal/25 md:grid-cols-3 md:divide-x md:divide-y-0">
          {audience.map(stat => (
            <div
              key={stat.label}
              className="flex flex-row-reverse items-center justify-between gap-4 py-4 md:flex-col-reverse md:items-start md:justify-end md:gap-2 md:px-6 md:py-1 md:first:pl-0 md:last:pr-0 lg:px-10"
            >
              <dt className="eyebrow text-right md:text-left">{stat.label}</dt>
              <dd className="font-heading text-4xl leading-none whitespace-nowrap lg:text-6xl xl:text-7xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="max-w-3xl text-lg leading-relaxed md:text-xl">
          Many are <strong>new to Austin</strong> and building their routines from scratch. They&apos;re
          wellness-minded, craving connection and <strong>open to trying new things.</strong>
        </p>
      </Section>

      <Section
        className="overflow-hidden bg-charcoal text-cream"
        innerClassName="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]"
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <p className="eyebrow text-pink">Social media reach</p>
            <h2 className="text-5xl leading-[0.98] md:text-6xl">A highly engaged community online.</h2>
          </div>
          <dl className="flex flex-wrap gap-x-12 gap-y-6">
            {social.map(stat => (
              <div key={stat.label} className="flex flex-col-reverse gap-1">
                <dt className="eyebrow text-cream/60">{stat.label}</dt>
                <dd className="font-heading text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-cream/75">
            <p>
              Our posts regularly reach{' '}
              <strong className="text-cream">thousands of people beyond our followers.</strong>
            </p>
            <p>
              We&apos;re proud of the reach we&apos;ve built online, and even prouder of what happens offline. Our
              social media is a tool, not the destination. It helps women find us, and once they do, they show up, put
              their phones down and genuinely connect.{' '}
              <strong className="text-cream">That&apos;s the real magic.</strong>
            </p>
          </div>
        </div>
        <div className="flex items-start justify-center gap-4 sm:gap-8">
          <PhoneFrame
            src="/photos/social-instagram-profile.jpg"
            alt="The No Girl Walks Alone Instagram profile: 12.9K followers"
            // The screenshot is cut off above Instagram's tab bar, so its own background fills in below.
            position="top"
            screen="#0c1013"
            className="-rotate-3 [zoom:0.36] sm:[zoom:0.56]"
          />
          <PhoneFrame
            src="/photos/social-tiktok-profile.jpg"
            alt="The No Girl Walks Alone TikTok profile: 33.7K followers"
            // This one starts below the status bar.
            position="bottom"
            screen="#fff"
            className="mt-32 rotate-3 [zoom:0.36] sm:[zoom:0.56]"
          />
        </div>
      </Section>

      <Section>
        <SectionIntro eyebrow="Ways to partner" title="As simple or as custom as your campaign needs">
          <p>
            Whether you want to get product into women&apos;s hands or build a full branded experience,{' '}
            <strong className="text-foreground">we&apos;ll design a partnership around your campaign goals.</strong>
          </p>
        </SectionIntro>
        <div className="flex flex-col gap-6">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map(way => (
              <li key={way.title} className="flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border">
                <Photo
                  src={way.photo}
                  alt=""
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  position={'position' in way ? way.position : undefined}
                  className="aspect-[4/3] rounded-none"
                />
                <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow text-berry dark:text-pink">{way.tier}</span>
                    <Scale level={way.level} />
                  </div>
                  <h3 className="text-2xl leading-tight">{way.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{way.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="grid gap-4 lg:grid-cols-2">
            {extras.map(way => (
              <li key={way.title} className="flex items-center gap-5 rounded-3xl bg-muted p-4 pr-6 md:gap-6">
                <Photo src={way.photo} alt="" sizes="9rem" className="aspect-square w-28 shrink-0 md:w-36" />
                <div className="flex flex-col gap-2">
                  <span className="eyebrow text-berry dark:text-pink">{way.tier}</span>
                  <h3 className="text-2xl leading-tight">{way.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{way.body}</p>
                </div>
              </li>
            ))}
          </ul>
          {tbd.startingPrice && <p className="text-muted-foreground">Partnerships start at {tbd.startingPrice}.</p>}
        </div>
      </Section>

      <Section id="past-partnerships" className="bg-muted">
        <SectionIntro eyebrow="Past partnerships" title="What we’ve built with brands.">
          <p>
            We love a collaborative approach: introducing our community to brands they&apos;ll genuinely love, while
            delivering the outcomes your campaign is built around.
          </p>
        </SectionIntro>
        <PartnerShowcase groups={partnershipGroups} />
      </Section>

      <Section className="bg-charcoal text-cream" innerClassName="gap-16 md:gap-20">
        <div className="flex flex-col gap-8">
          <p className="eyebrow text-pink">How it works</p>
          {/* A small flow chart: each step points to the next, across on desktop and down on mobile. */}
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-12">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex gap-4 rounded-3xl bg-cream/[0.06] p-5 ring-1 ring-cream/15 md:p-6"
              >
                <span className="font-heading text-4xl leading-none text-pink">{i + 1}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xl leading-tight">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-cream/65">{step.body}</p>
                </div>
                {i < steps.length - 1 && (
                  <>
                    <ArrowRightIcon
                      aria-hidden
                      className="absolute top-1/2 -right-10 hidden size-8 -translate-y-1/2 text-pink lg:block"
                    />
                    <ArrowDownIcon
                      aria-hidden
                      className="absolute -bottom-9 left-1/2 size-7 -translate-x-1/2 text-pink lg:hidden"
                    />
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col items-center gap-6 border-t border-cream/15 pt-16 text-center md:pt-20">
          <h2 className="text-4xl leading-[1.02] md:text-5xl xl:whitespace-nowrap">
            Have something bigger in mind? We&apos;re <em>dreamers</em> too.
          </h2>
          <div className="flex max-w-4xl flex-col gap-4 text-lg leading-relaxed text-cream/75">
            <p>
              Some of our favorite partnerships started with &ldquo;what if?&rdquo; If you have a vision that
              doesn&apos;t fit in a box,{' '}
              <strong className="text-cream">let&apos;s get on a call and build it together.</strong> We love partnering
              with brands that fit naturally into the lives of the women in our community,{' '}
              <strong className="text-cream">especially brands that help them feel healthy, well and connected.</strong>
            </p>
          </div>
          <Button size="xl" className="mt-2" render={<a href="#inquiry" />} nativeButton={false}>
            Tell us your idea
            <ArrowDownIcon data-icon="inline-end" className="motion-safe:animate-bounce" />
          </Button>
        </div>
      </Section>

      <Section id="inquiry" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
          <SectionIntro eyebrow="Partner with us" title="Let’s build something together.">
            <p>
              Tell us a little about your brand and what you&apos;re imagining. We&apos;ll be in touch to set up a call.
            </p>
          </SectionIntro>
          {/* Product in hand: the moment a partnership is for. Desktop only, so the form stays close on phones. */}
          <Photo
            src="/photos/brand-product-in-hand-v2.jpg"
            alt="Two smiling walkers hold up cans of Saps after a walk"
            sizes="(min-width: 1024px) 30rem, 0px"
            className="hidden aspect-[4/5] max-w-md lg:block"
          />
        </div>
        <div className="flex flex-col gap-6">
          <BrandInquiryForm />
          <p>
            <strong>Are you a local Austin business?</strong> We&apos;d love to connect.{' '}
            <Link href="/local-partnerships" className="underline decoration-2 underline-offset-4">
              Learn about local partnerships →
            </Link>
          </p>
        </div>
      </Section>

      <Section id="faq" innerClassName="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionIntro eyebrow="FAQ" title="Partnership FAQ" />
        <Faq items={faq} />
      </Section>
    </>
  );
}
