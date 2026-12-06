import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { volunteerFormUrl } from '@/lib/walks';

const page = navEntry('/volunteer');

export const metadata: Metadata = navMetadata(page);

const traits = [
  'Is organized, reliable, and follows through',
  'Cares deeply about building community',
  'Brings positive energy and creative ideas to the table',
  'Can commit time and show up consistently',
];

const committees = [
  {
    name: 'Walk Operations',
    body: 'This committee leads our weekly walks, supports on-site coordination, and ensures every woman feels welcomed and supported from start to finish.',
    tone: 'bg-pink text-charcoal',
  },
  {
    name: 'Fundraising & Events',
    body: 'This committee builds partnerships, plans community events, and develops creative ways to sustain and grow our mission.',
    tone: 'bg-charcoal text-cream',
  },
  {
    name: 'Marketing',
    body: 'This committee shares our story, manages communications, and helps our community stay informed, inspired, and connected.',
    tone: 'bg-clay text-charcoal',
  },
];

const openings = ['Walk Leaders', 'Social Media', 'Event Planning', 'Operations', 'Email Marketing', 'And more…'];

function ApplyButton({ variant }: { variant?: 'onPink' }) {
  return (
    <Button
      size="xl"
      variant={variant ?? 'default'}
      render={<a href={volunteerFormUrl} target="_blank" rel="noopener noreferrer" />}
      nativeButton={false}
    >
      Apply here! <ArrowUpRightIcon />
    </Button>
  );
}

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Want to be part of something bigger?"
        image={{ src: '/photos/hero-volunteer.jpg' }}
      >
        <div>
          <ApplyButton />
        </div>
      </PageHero>

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro
          eyebrow="Join the movement"
          title={
            <>
              Volunteer <em>with us</em>.
            </>
          }
        >
          <p>
            No Girl Walks Alone thrives because of the people who give their time, energy, and ideas to make it happen.
            If you&apos;re someone who follows through, brings creative energy, and believes in the power of showing up,
            you&apos;ll fit right in here.
          </p>
          <p>
            We welcome people from all backgrounds and skill sets to apply. Whether you&apos;re drawn to event planning,
            marketing, or leading walks, there&apos;s a place for you on one of our committees.
          </p>
        </SectionIntro>
        <div className="flex flex-col gap-6 rounded-[2rem] bg-card p-8 ring-1 ring-border md:p-10">
          <p className="font-heading text-3xl">Are you someone who…</p>
          <ul className="flex flex-col gap-4">
            {traits.map(t => (
              <li key={t} className="flex items-start gap-4 text-lg">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-pink text-charcoal">
                  <CheckIcon className="size-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-muted">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionIntro eyebrow="Our non-profit structure" title="Built entirely by volunteers">
            <p>
              No Girl Walks Alone is a 501(c)(3) nonprofit organization built entirely by volunteers. Every walk, event,
              and initiative is made possible by people who give their time and heart to the mission. While we&apos;re
              still in our early stages of fundraising and growth, our focus remains on building a strong foundation for
              the future.
            </p>
            <p>
              At this time, our organization is completely volunteer-run. We ask that all volunteers commit a minimum of{' '}
              <strong className="font-semibold text-foreground">five hours each month</strong>, though many choose to be
              more involved as they grow with the community.
            </p>
          </SectionIntro>
          <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
            <h3 className="text-3xl text-foreground">How we&apos;re organized</h3>
            <p>
              No Girl Walks Alone is organized to be simple and collaborative. At the top is our Board of Directors. The
              board provides leadership, oversight, and guidance for the organization. Our committees work alongside the
              board to bring the No Girl Walks Alone mission to life with hands-on work, creativity, direct community
              interaction.
            </p>
            <p>
              Together, these three committees form the backbone of No Girl Walks Alone, each playing a key role in
              creating spaces where women feel seen, connected, and never alone.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {committees.map((c, i) => (
            <div key={c.name} className={cn('flex min-h-72 flex-col justify-between gap-8 rounded-3xl p-8', c.tone)}>
              <span className="font-mono text-xs tracking-[0.2em] uppercase opacity-70">Committee 0{i + 1}</span>
              <span className="flex flex-col gap-3">
                <span className="font-heading text-3xl">{c.name}</span>
                <span className="leading-relaxed opacity-85">{c.body}</span>
              </span>
            </div>
          ))}
        </div>
      </Section>

      <section id="apply" className="on-pink bg-pink text-charcoal">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-24 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:py-32">
          <div className="flex flex-col items-start gap-6">
            <p className="eyebrow">Now recruiting</p>
            <h2 className="text-5xl leading-[0.95] md:text-7xl">Interested in joining a committee?</h2>
            <p className="text-lg">We are specifically looking for volunteers in the following areas:</p>
            <ul className="flex flex-wrap gap-2">
              {openings.map(o => (
                <li key={o} className="rounded-full border-2 border-charcoal px-4 py-1.5 font-medium">
                  {o}
                </li>
              ))}
            </ul>
            <ApplyButton variant="onPink" />
          </div>
          <Photo
            src="/photos/volunteer-welcome.jpg"
            alt="A volunteer hugging a walker at the welcome table"
            className="aspect-[4/5] w-full max-w-md justify-self-center"
          />
        </div>
      </section>
    </>
  );
}
