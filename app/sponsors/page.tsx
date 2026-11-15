import { ArrowDownIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { Faq } from '@/components/faq';
import { Marquee } from '@/components/marquee';
import { PageHero } from '@/components/page-hero';
import { Section, SectionIntro } from '@/components/section';
import { SponsorForm } from '@/components/sponsor-form';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';
import type { FaqItem } from '@/lib/walks';

const page = navEntry('/sponsors');

export const metadata: Metadata = navMetadata(page);

const ways = [
  'Product handouts',
  'Social media partnership',
  'In-person activations',
  'Sampling stations',
  'Featured guest walks',
  '& more',
];

const tones = ['bg-pink text-charcoal', 'bg-charcoal text-cream', 'bg-clay text-charcoal'];

const sponsorFaq: readonly FaqItem[] = [
  {
    q: 'What type of sponsors do you accept?',
    a: [
      'We are open to creative partnerships with brands that align with our mission. Reach out with your ideas or let’s brainstorm together!',
    ],
  },
  {
    q: 'I want to give product to be handed out. How can I do that?',
    a: [
      'Thanks for thinking of us! We welcome product donations through our sponsorship program. If you think your brand is a fit for our community, reach out and we’ll share our sponsorship options.',
    ],
  },
  { q: 'Do we have to be present?', a: ['Nope! We’re happy to collaborate even if your team can’t attend in person.'] },
  {
    q: 'Is this tax deductible?',
    a: [
      'Yes! No Girl Walks Alone is a non-profit, tax-exempt charitable organization under Section 501(c)(3) of the Internal Revenue Code.',
    ],
  },
  {
    q: 'I own my own business & want to promote my services at your walks. Can I do that?',
    a: [
      'We love supporting women-owned businesses, and we occasionally welcome aligned partnerships with brands from time to time. That said, our weekly walks aren’t a space for ongoing self-promotion — they’re built for connection, presence, and community. The best way to get involved is simply to show up, walk with us, and meet people naturally.',
    ],
  },
  {
    q: 'We want to invite your community to our upcoming event.',
    a: [
      'Thanks for thinking of us! At this time, we’re focused on our weekly walks and typically don’t take on outside events. We’d still be happy to connect and stay in touch for future possibilities.',
    ],
  },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sponsor a walk"
        title="We love working with mission-aligned brands."
        image={{ src: '/photos/hero-sponsors.jpg', position: 'center 40%' }}
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          Partner with a community built around wellness, connection, and empowering women.
        </p>
        <div>
          <Button size="xl" render={<a href="#sponsor-interest" />} nativeButton={false}>
            See sponsorship options <ArrowDownIcon />
          </Button>
        </div>
      </PageHero>

      <Marquee
        items={['45k+ social community', '10,000+ attendees', 'Every Wednesday', 'Austin, TX', '501(c)(3)']}
        className="bg-pink text-charcoal"
      />

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="Why partner" title="Wellness, community, empowerment." />
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            No Girl Walks Alone isn&apos;t your average walking club. At our core, we&apos;re focused on wellness,
            community, and most importantly empowering women.
          </p>
          <p>
            If your brand aligns with our core ideas and mission — or you just make something our community would love —
            we&apos;d love to connect and explore sponsorship opportunities.
          </p>
        </div>
      </Section>

      <Section className="bg-muted">
        <SectionIntro eyebrow="Partnership" title="How we work with brands">
          <p>Different ways your brand can get involved:</p>
        </SectionIntro>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {ways.map((w, i) => (
            <li
              key={w}
              className={cn(
                'flex aspect-[5/3] flex-col justify-between rounded-3xl p-6 md:p-8',
                tones[i % tones.length]
              )}
            >
              <span className="font-mono text-xs tracking-[0.2em] uppercase opacity-70">0{i + 1}</span>
              <span className="font-heading text-2xl leading-tight md:text-4xl">{w}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="sponsor-interest" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionIntro eyebrow="Let’s connect" title="Interested in sponsoring a walk?">
          <p>Reach out for more information on how to sponsor a walk.</p>
        </SectionIntro>
        <SponsorForm />
      </Section>

      <Section id="faq" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionIntro eyebrow="FAQ" title="Sponsorship FAQ" />
        <Faq items={sponsorFaq} />
      </Section>
    </>
  );
}
