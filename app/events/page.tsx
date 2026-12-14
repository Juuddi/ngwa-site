import { ArrowUpRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Faq } from '@/components/faq';
import { PageHero } from '@/components/page-hero';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { isHidden, navEntry, navMetadata } from '@/lib/nav';
import { siteEmail } from '@/lib/site';
import { educationFaq, educationWalks, sweatpalsUrl } from '@/lib/walks';

const page = navEntry('/events');

export const metadata: Metadata = navMetadata(page);

export default function EventsPage() {
  if (isHidden(page)) notFound();

  return (
    <>
      <PageHero
        eyebrow="Upcoming events · 2026 guest speaker walks"
        title={page.title}
        image={{ src: '/photos/hero-events.jpg', position: 'center 70%' }}
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          No Girl Walks Alone hosts monthly Education Walks that combine movement, community, and expert-led
          conversations on topics that impact women&apos;s safety, health, and wellbeing.
        </p>
        <div>
          <Button
            size="xl"
            render={<a href={sweatpalsUrl} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
          >
            RSVP on Sweatpals <ArrowUpRightIcon />
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionIntro eyebrow="2026 walk calendar" title="Mark your calendar">
          <p>Same walking day & time! Wednesday evening at Mattina Coffee.</p>
        </SectionIntro>
        <ol className="flex flex-col border-t border-border">
          {educationWalks.map((walk, i) => (
            <li
              key={walk.title}
              className="group grid gap-4 border-b border-border py-10 md:grid-cols-[10rem_1fr_1.2fr] md:items-baseline md:gap-10"
            >
              <span className="font-heading text-7xl leading-none text-pink">0{i + 1}</span>
              <div className="flex flex-col gap-2">
                <p className="eyebrow text-muted-foreground">{walk.date}</p>
                <h3 className="text-3xl leading-tight md:text-4xl">{walk.title}</h3>
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground">{walk.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-5 py-24 md:px-8">
          <p className="eyebrow">Education is a core part of our walks</p>
          <h2 className="max-w-4xl text-5xl leading-[0.95] md:text-7xl">Have a topic or speaker suggestion?</h2>
          <p className="max-w-2xl text-lg leading-relaxed">
            Share ideas for guest speakers or topics you&apos;d like to learn more about at future No Girl Walks Alone
            walks.
          </p>
          <Button
            size="xl"
            variant="onPink"
            render={<a href={`mailto:${siteEmail}?subject=${encodeURIComponent('Education walk suggestion')}`} />}
            nativeButton={false}
          >
            Submit a suggestion!
          </Button>
        </div>
      </section>

      <Section innerClassName="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionIntro eyebrow="FAQ" title="Education walks, explained" />
        <Faq items={educationFaq} />
      </Section>
    </>
  );
}
