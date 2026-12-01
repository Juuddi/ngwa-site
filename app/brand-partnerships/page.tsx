import { ArrowDownIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandInquiryForm } from '@/components/brand-inquiry-form';
import { Faq } from '@/components/faq';
import { Marquee } from '@/components/marquee';
import { PageHero } from '@/components/page-hero';
import { type CaseStudy, PartnerCarousel } from '@/components/partner-carousel';
import { Section, SectionIntro } from '@/components/section';
import { StatBar } from '@/components/stat-bar';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import type { FaqItem } from '@/lib/walks';

// Built from NGWA's Brand Partnerships page brief. Language rule from the brief: never "sponsor" on this
// page; say partner, partnership, brand presence, or activation.

const page = navEntry('/brand-partnerships');

export const metadata: Metadata = navMetadata(page);

// TBD (client): values NGWA still has to confirm. Anything null is left off the page until it is filled in.
const tbd = {
  averageWalkers: null as string | null, // "[XX] average walkers per event"
  ageRange: null as string | null, // "primarily women ages XX–XX"
  startingPrice: null as string | null, // optional "Partnerships start at $[X]."
};

// Wordmarks until NGWA supplies one-color logo files. Each brand must OK being listed before launch.
const brands = ['Chewy Vet Care', 'Pepsi', 'Aston Martin F1', 'Grace & Stella', 'NOBULL'];

const stats = [
  { value: '10,000+', label: 'women reached in person' },
  { value: '4.5 years', label: 'of weekly walks' },
  { value: tbd.averageWalkers, label: 'average walkers per event' },
  // From the current site ("45k+ social community"); the brief asks NGWA to confirm the follower count.
  { value: '45k+', label: 'social followers' },
];

const comparison = [
  ['Seen for a few seconds on a screen', 'Experienced in person', ': tried, tasted, worn and talked about'],
  ['One creator’s audience', 'Hundreds of women in one place', ', plus our online community'],
  ['Passive scrolling', 'Real conversations', ' with your team and product'],
  ['Content only', 'Content and connection', ': we capture the moment for your channels too'],
] as const;

// Ordered from simplest to most custom; the last two sit outside that scale.
const ways = [
  {
    tier: 'Simple',
    title: 'Product Sampling',
    body: 'Get your product into the hands of hundreds of women at one of our weekly walks: samples, swag bags or product handouts.',
  },
  {
    tier: 'Simple+',
    title: 'Brand Presence at a Weekly Walk',
    body: 'Your team shows up to a Wednesday walk with tabling, brand ambassadors and a chance to meet our community face to face.',
  },
  {
    tier: 'Elevated',
    title: 'Brand-Hosted Walk',
    body: 'A walk built around your brand, from the branded experience and on-site moments to the content that comes after.',
  },
  {
    tier: 'Fully custom',
    title: 'Custom Event & Activation',
    body: 'A one-of-a-kind event designed from scratch. We handle the planning, vendors and production, and our community shows up.',
  },
  {
    tier: 'Add-on',
    title: 'Content & Social',
    body: 'Social promotion and original content featuring your brand, captured at our walks and created for your channels.',
  },
  {
    tier: 'Long-term',
    title: 'Multi-Walk Partnerships',
    body: 'Show up again and again. Recurring partnerships across multiple walks build real familiarity and trust with our community.',
  },
];

// TBD (client): Maddie is rewriting this copy. Still missing: photos for Chewy, Grace & Stella and NOBULL, logos
// for all but Aston Martin, copy for NOBULL, and a results line (attendees / reach / units) for each.
const caseStudies: readonly CaseStudy[] = [
  {
    tag: 'Custom event',
    name: 'Aston Martin Aramco Formula One Team',
    logo: { src: '/logos/aston-martin-wide.png', width: 2560, height: 1039 },
    body: (
      <>
        A fully custom event, separate from our regular walks. We managed outside vendors, including a{' '}
        <strong>matcha cart</strong>, and the team brought one of their <strong>Formula One cars</strong> on-site for
        our community to experience.
      </>
    ),
    points: ['Custom standalone event', 'Vendor management', 'On-site car display'],
    photos: [
      {
        src: '/photos/partner-aston-martin-car.jpg',
        alt: 'Walkers gathered around the Aston Martin Aramco Formula One car on display before the walk',
        wide: true,
      },
      {
        src: '/photos/partner-aston-martin-skyline.jpg',
        alt: 'A large group photo of the race-week walk at night with the downtown Austin skyline behind',
        wide: true,
      },
    ],
    links: [
      {
        label: 'Read the Aston Martin F1 feature',
        href: 'https://www.astonmartinf1.com/en-GB/news/feature/i-am-austin-for-the-new-generation-of-fans',
      },
      { label: 'See the group photo', href: 'https://www.instagram.com/p/DevcviSBArL/' },
      { label: 'Aston Martin F1 on X', href: 'https://x.com/AstonMartinF1/status/2112982818037084329' },
    ],
  },
  {
    tag: 'Multi-walk partnership',
    name: 'Chewy Vet Care',
    body: (
      <>
        Chewy Vet Care partnered with us across <strong>four walks</strong>. Their brand ambassadors tabled on-site and
        handed out swag bags to our community, with social media promotion before and after each walk.
      </>
    ),
    points: ['4 walks', 'On-site tabling + brand ambassadors', 'Swag bags', 'Social promotion'],
    links: [
      { label: 'Watch the reel', href: 'https://www.instagram.com/reel/DGMGianBaAK/' },
      { label: 'See the post', href: 'https://www.instagram.com/p/DUjBUzOgXyJ/' },
      { label: 'See another post', href: 'https://www.instagram.com/p/DX7oB2wB7FX/' },
    ],
  },
  {
    tag: 'Product sampling + content',
    name: 'Pepsi',
    body: (
      <>
        Pepsi joined us for a summer walk to introduce their <strong>new product</strong> to our community. We handed it
        out on-site and created original content featuring the product for Pepsi to use.
      </>
    ),
    points: ['Summer walk', 'New product sampling', 'Original content delivered to the brand'],
    photos: [
      { src: '/photos/partner-pepsi-cooler.jpg', alt: 'A cooler of iced Pepsi Prebiotic Cola cans with an NGWA cap' },
      { src: '/photos/partner-pepsi-walker.jpg', alt: 'A smiling walker holds up a Pepsi can on the downtown trail' },
    ],
  },
  {
    tag: 'Brand-hosted walk',
    name: 'Grace & Stella',
    body: (
      <>
        Grace &amp; Stella asked us to host a <strong>special Saturday morning walk</strong> built entirely around their
        brand, a fully branded experience from start to finish.
      </>
    ),
    points: ['Dedicated Saturday walk', 'Fully branded experience'],
  },
  {
    tag: 'Brand collab',
    name: 'NOBULL',
    links: [{ label: 'Watch the reel', href: 'https://www.instagram.com/reel/DC2VBeHyJaY/' }],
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
        title="Real women. Real connection. In real life."
        image={{ src: '/photos/hero-sponsors.jpg', position: 'center 40%' }}
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          No Girl Walks Alone brings <strong className="text-cream">hundreds of women together every week</strong> to
          walk, talk and put their phones down. For brands, that means something influencer marketing can&apos;t offer:{' '}
          <strong className="text-cream">face-to-face moments with a community that actually shows up.</strong>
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

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="Why in person" title="The in-person alternative to influencer marketing">
          <p>
            Most brands reach women through a screen: a sponsored post, a 3-second scroll, a view that&apos;s gone as
            fast as it came. <strong className="text-foreground">We put your brand in her hands.</strong>
          </p>
          <p>
            At our walks, women meet your brand{' '}
            <strong className="text-foreground">in person, in a moment where they already feel good</strong>: connected,
            energized and surrounded by friends. Then that moment keeps going online through our content and social
            channels.
          </p>
          <p className="font-heading text-2xl leading-snug text-foreground md:text-3xl">
            In-person connection with hundreds of women, plus digital reach. That&apos;s the No Girl Walks Alone
            difference.
          </p>
        </SectionIntro>
        <table className="h-fit w-full overflow-hidden rounded-3xl text-left ring-1 ring-border">
          <thead>
            <tr className="align-top">
              <th scope="col" className="eyebrow w-1/2 bg-muted p-5 font-normal text-muted-foreground md:p-6">
                A typical influencer post
              </th>
              <th scope="col" className="eyebrow w-1/2 bg-pink p-5 font-normal text-charcoal md:p-6">
                A No Girl Walks Alone activation
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([post, lead, rest]) => (
              <tr key={post} className="border-t border-border align-top leading-relaxed">
                <td className="bg-muted p-5 text-muted-foreground md:p-6">{post}</td>
                <td className="bg-card p-5 md:p-6">
                  <strong>{lead}</strong>
                  {rest}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section className="on-pink bg-pink text-charcoal">
        <h2 className="text-5xl leading-[0.98] md:text-6xl">Who you&apos;ll reach</h2>
        <StatBar stats={stats} />
        <p className="max-w-3xl text-lg leading-relaxed">
          Our community is {tbd.ageRange && <strong>{tbd.ageRange}, </strong>}health- and wellness-minded, social and{' '}
          <strong>looking for ways to feel good and connect</strong>. They&apos;re the kind of women who try something
          new and tell their friends about it.
        </p>
      </Section>

      <Section>
        <SectionIntro eyebrow="Ways to partner" title="As simple or as custom as your campaign needs">
          <p>
            Whether you want to get product into women&apos;s hands or build a full branded experience,{' '}
            <strong className="text-foreground">we&apos;ll design a partnership around your campaign goals.</strong>
          </p>
        </SectionIntro>
        <div className="flex flex-col gap-4">
          <div aria-hidden className="hidden items-center gap-4 lg:flex">
            <span className="eyebrow">Simple</span>
            <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-clay via-pink to-berry" />
            <span className="eyebrow">Fully custom</span>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((way, i) => (
              <li
                key={way.title}
                className={
                  i < 4
                    ? 'flex min-h-72 flex-col justify-between gap-8 rounded-3xl bg-card p-6 ring-1 ring-border md:p-8'
                    : 'flex flex-col justify-between gap-8 rounded-3xl bg-muted p-6 md:p-8 lg:col-span-2'
                }
              >
                <span className="eyebrow text-berry dark:text-pink">{way.tier}</span>
                <span className="flex flex-col gap-3">
                  <span className="font-heading text-3xl leading-tight">{way.title}</span>
                  <span className="leading-relaxed text-muted-foreground">{way.body}</span>
                </span>
              </li>
            ))}
          </ul>
          {tbd.startingPrice && <p className="text-muted-foreground">Partnerships start at {tbd.startingPrice}.</p>}
        </div>
      </Section>

      <Section id="past-partnerships" className="bg-muted">
        <SectionIntro eyebrow="Past partnerships" title="What we’ve built with brands" />
        <PartnerCarousel studies={caseStudies} />
        <figure className="flex flex-col gap-4 border-l-4 border-pink pl-6 md:pl-8">
          <p className="eyebrow text-muted-foreground">As seen in</p>
          <blockquote className="font-heading text-2xl leading-snug md:text-3xl">
            &ldquo;No Girl Walks Alone is an Austin community built around connection and showing up as you are.&rdquo;
          </blockquote>
          <figcaption className="text-muted-foreground">
            <a
              href="https://www.astonmartinf1.com/en-GB/news/feature/i-am-austin-for-the-new-generation-of-fans"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-2 underline-offset-4"
            >
              Aston Martin Aramco F1 Team, &ldquo;I / AM Austin&rdquo; race-week feature
            </a>
            , October 2026
          </figcaption>
        </figure>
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
