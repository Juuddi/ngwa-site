import { ArrowDownIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandInquiryForm } from '@/components/brand-inquiry-form';
import { Faq } from '@/components/faq';
import { Marquee } from '@/components/marquee';
import { PageHero } from '@/components/page-hero';
import { PartnerShowcase } from '@/components/partner-showcase';
import { PhoneFrame } from '@/components/phone-frame';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';
import type { FaqItem } from '@/lib/walks';
import { partnerships } from './partnerships';

// Built from NGWA's Brand Partnerships page brief. Language rule from the brief: never "sponsor" on this
// page; say partner, partnership, brand presence, or activation.

const page = navEntry('/brand-partnerships');

export const metadata: Metadata = navMetadata(page);

// TBD (client): values NGWA still has to confirm. Anything null is left off the page until it is filled in.
const tbd = {
  startingPrice: null as string | null, // optional "Partnerships start at $[X]."
};

const brands = ['NOBULL', 'San Antonio Spurs', 'The Farmer’s Dog', 'Pepsi', 'Aston Martin F1'];

const audience = [
  {
    title: '25–35',
    body: 'The age range most of our walkers fall into, with women of all ages walking with us every week',
  },
  {
    title: 'New to Austin',
    body: 'Many of our weekly walkers recently moved here and are building their routines, favorite spots and go-to brands from scratch',
  },
  {
    title: 'Wellness-minded',
    body: 'They’re looking for healthy ways to get their steps in, feel good and try something new',
  },
  {
    title: 'Craving connection',
    body: 'Every one of them came looking for authentic connection, and they find it here',
  },
];

const social = [
  { value: '12.9K', label: 'Instagram followers' },
  { value: '33.7K', label: 'TikTok followers' },
  { value: '150K+', label: 'Monthly reach' },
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
    photo: '/photos/ways-hosted.jpg',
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

// How involved a partnership is, as four short bars. The tier name beside it says the same in words.
function Scale({ level }: { level: number }) {
  return (
    <span aria-hidden className="flex gap-1">
      {[1, 2, 3, 4].map(step => (
        <span key={step} className={cn('h-1.5 w-5 rounded-full', step <= level ? 'bg-pink' : 'bg-border')} />
      ))}
    </span>
  );
}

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
          No Girl Walks Alone brings <strong className="text-cream">hundreds of women together every week</strong> to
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

      <Section className="on-pink bg-pink text-charcoal">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Who you&apos;ll reach</p>
            <h2 className="text-5xl leading-[0.98] md:text-6xl">Women who show up.</h2>
            <p className="max-w-xl text-lg leading-relaxed">
              Our walkers are women of all ages, and they share something special: the courage to step out of their
              comfort zone and <strong>show up to something new, often completely alone.</strong>
            </p>
          </div>
          <Photo
            src="/photos/brand-reach.jpg"
            alt="Walkers smiling around a table at a community event"
            className="aspect-[3/2] shadow-[0_30px_60px_-30px_rgb(43_37_32/0.6)]"
          />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audience.map(item => (
            <li key={item.title} className="flex flex-col gap-2 rounded-3xl bg-cream/40 p-6 md:p-7">
              <h3 className="text-3xl leading-tight">{item.title}</h3>
              <p className="leading-relaxed text-charcoal/80">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="max-w-5xl font-heading text-3xl leading-tight md:text-4xl">
          10,000+ women have walked with us, and they&apos;re exactly the kind of women who try something new and tell
          their friends about it.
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
        <div className="flex justify-center gap-4 sm:gap-8">
          <PhoneFrame
            src="/photos/social-instagram-profile.jpg"
            alt="The No Girl Walks Alone Instagram profile: 12.9K followers"
            island={false}
            className="w-[44%] max-w-64 -rotate-3"
          />
          <PhoneFrame
            src="/photos/social-tiktok-profile.jpg"
            alt="The No Girl Walks Alone TikTok profile: 33.7K followers"
            className="mt-16 w-[44%] max-w-64 rotate-3"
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
        <PartnerShowcase items={partnerships} />
      </Section>

      <Section className="bg-charcoal text-cream" innerClassName="items-center text-center">
        <h2 className="max-w-4xl text-5xl leading-[0.98] md:text-7xl">
          Have something bigger in mind? We&apos;re <em>dreamers</em> too.
        </h2>
        <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-cream/75">
          <p>
            Some of our favorite partnerships started with &ldquo;what if?&rdquo; If you have a vision that doesn&apos;t
            fit in a box, <strong className="text-cream">let&apos;s get on a call and build it together.</strong>
          </p>
          <p>
            We love partnering with brands that fit naturally into the lives of the women in our community,{' '}
            <strong className="text-cream">especially brands that help them feel healthy, well and connected.</strong>
          </p>
        </div>
      </Section>

      <Section>
        <SectionIntro eyebrow="The process" title="How it works" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-3xl bg-muted p-6 md:p-8">
              <span className="font-heading text-6xl text-berry dark:text-pink">{i + 1}</span>
              <h3 className="text-2xl leading-tight">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="inquiry" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionIntro eyebrow="Partner with us" title="Let’s build something together.">
          <p>
            Tell us a little about your brand and what you&apos;re imagining. We&apos;ll be in touch to set up a call.
          </p>
        </SectionIntro>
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
