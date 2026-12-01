import { ArrowUpRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { board, founder, marketingCommittee, type Person, walkLeaders } from '@/lib/team';

const page = navEntry('/about');

export const metadata: Metadata = navMetadata(page);

const story = [
  'No Girl Walks Alone is an Austin-based nonprofit bringing women together through free, welcoming weekly walks. What started in 2022 as a simple invitation to get outside and meet new people has grown into something much bigger: a place where strangers become friends, connections happen naturally, and women find a sense of belonging in their city.',
  'We believe making friends as an adult doesn’t have to be complicated. Sometimes all it takes is showing up, stepping outside your comfort zone, and saying hello.',
  'Our walks aren’t about exercise, keeping pace, or showing up a certain way. They’re about good conversations, familiar faces, fresh air, and the little moments that remind us how meaningful human connection can be.',
  'Every week, we create space for women from all walks of life to come together, exactly as they are. Whether you’re new to Austin, navigating a new chapter, looking to make friends, or simply wanting to get outside, there’s a place for you here.',
  'Four years later, our mission remains simple: to make meaningful connection more accessible and remind women that no one has to navigate life alone.',
];

const initials = (name: string) =>
  name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2);

// Team photo in a pink ring, or initials when we don't have a photo yet.
function Face({ person, className }: { person: Person; className: string }) {
  return person.photo ? (
    <Image
      src={person.photo}
      alt=""
      width={160}
      height={160}
      className={cn('shrink-0 rounded-full object-cover ring-2 ring-pink', className)}
    />
  ) : (
    <span
      aria-hidden
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-pink font-heading text-charcoal',
        className
      )}
    >
      {initials(person.name)}
    </span>
  );
}

function PersonChip({ person }: { person: Person }) {
  const inner = (
    <>
      <Face person={person} className="size-20 text-2xl" />
      <span className="flex flex-1 flex-col">
        <span className="font-medium">{person.name}</span>
        {person.href ? <span className="text-sm text-muted-foreground">Connect with me</span> : null}
      </span>
      {person.href ? (
        <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink" />
      ) : null}
    </>
  );
  const cls = 'group flex items-center gap-4 rounded-2xl border border-border bg-card p-3 pr-5';
  return person.href ? (
    <a
      href={person.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} transition-colors hover:border-pink`}
    >
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our story · Since 2022" title={page.title} image={{ src: '/photos/hero-about.jpg' }}>
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">{page.description}</p>
      </PageHero>

      <Section innerClassName="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionIntro
            eyebrow="Our story"
            title={
              <>
                Strangers become <em>friends</em>.
              </>
            }
          />
          <Photo
            src="/photos/about-first-walks.jpg"
            alt="A group of women walking downtown together"
            sizes="24rem"
            className="hidden aspect-[4/5] w-full max-w-sm lg:block"
          />
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed">
          {story.map(p => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-heading text-3xl leading-snug text-berry dark:text-pink">
            Come as you are. We can&apos;t wait to meet you.
          </p>
        </div>
      </Section>

      {/* Founder. */}
      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-24 md:px-8 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-32">
          {/* Sticky lives on a wrapper: next/image `fill` needs its own parent to stay `relative`. */}
          <div className="w-full max-w-md lg:sticky lg:top-28 lg:max-w-none lg:self-start">
            <Photo
              src="/photos/about-founder.jpg"
              alt="Maddie Scales, founder of No Girl Walks Alone"
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="center 35%"
              className="aspect-[4/5] w-full shadow-[0_24px_60px_-30px_rgb(43_37_32/0.6)]"
            />
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <p className="eyebrow">Meet the founder</p>
              <blockquote className="font-heading text-4xl leading-[1.05] md:text-5xl">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>
            </div>
            <div className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed">
              {founder.bio.map(p => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="flex flex-col gap-6 border-t-2 border-charcoal/80 pt-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-1">
                <p className="font-heading text-3xl">{founder.name}</p>
                <p className="eyebrow opacity-75">
                  {founder.role} · Hometown — {founder.hometown}
                </p>
              </div>
              <Button
                size="xl"
                variant="onPink"
                render={<a href={founder.href} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
              >
                Connect with Maddie <ArrowUpRightIcon />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Team. */}
      <Section>
        <SectionIntro eyebrow="Meet the team" title="The people behind every walk">
          <p>
            No Girl Walks Alone is run entirely by volunteers: a board of directors, walk leaders who show up every
            Wednesday, and a marketing committee that tells our story.
          </p>
        </SectionIntro>

        <div className="flex flex-col gap-6">
          <h3 className="text-3xl">Board of directors</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: founder.name,
                role: founder.role,
                hometown: founder.hometown,
                href: founder.href,
                photo: founder.photo,
              },
              ...board,
            ].map(person => (
              <a
                key={person.name}
                href={person.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-6 rounded-3xl bg-charcoal p-7 text-cream transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="flex items-start justify-between">
                  <Face person={person} className="size-20 text-2xl" />
                  <ArrowUpRightIcon className="size-5 text-cream/50 transition-colors group-hover:text-pink" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-heading text-3xl">{person.name}</span>
                  <span className="text-sm text-cream/70">{person.role}</span>
                  <span className="eyebrow mt-2 text-pink">Hometown — {person.hometown}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-3xl">Volunteer walk leaders</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {walkLeaders.map(person => (
              <PersonChip key={person.name} person={person} />
            ))}
            <Link
              href="/volunteer"
              className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-pink bg-pink/10 p-3 pr-5 pl-5 font-medium transition-colors hover:bg-pink hover:text-charcoal"
            >
              Open position · Apply here
              <ArrowUpRightIcon className="size-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-3xl">Marketing volunteer committee</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {marketingCommittee.map(person => (
              <PersonChip key={person.name} person={person} />
            ))}
          </div>
        </div>
      </Section>

      {/* Get involved. */}
      <Section className="bg-muted" innerClassName="grid items-center gap-12 lg:grid-cols-2">
        <SectionIntro
          eyebrow="Get involved"
          title={
            <>
              Volunteer with <em>us</em>
            </>
          }
        >
          <p>
            No Girl Walks Alone wouldn&apos;t be what it is without the people who show up week after week, behind the
            scenes and beside one another. Our volunteers are the heartbeat of this community, turning ideas into action
            and helping every walk, event, and initiative come to life. We&apos;re endlessly grateful for the time,
            care, and energy they pour into making this mission real.
          </p>
          <p>
            If you&apos;re inspired to get involved, visit our Volunteer page to learn more about volunteer
            opportunities. Or, if you&apos;d like to support our work in another way, head to the Donate page to help us
            keep building spaces where women never have to walk alone.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="xl" render={<Link href="/volunteer" />} nativeButton={false}>
              Volunteer
            </Button>
            <Button size="xl" variant="outline" render={<Link href="/donate" />} nativeButton={false}>
              Donate
            </Button>
          </div>
        </SectionIntro>
        <div className="grid grid-cols-2 gap-4">
          <Photo
            src="/photos/about-group.jpg"
            alt="A big crowd of walkers gathered on the lawn"
            position="center 60%"
            className="col-span-2 aspect-[16/9]"
          />
          <Photo
            src="/photos/about-leaders.jpg"
            alt="Three walk leaders in front of a food truck"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="aspect-[3/4]"
          />
          <Photo
            src="/photos/about-crowd.jpg"
            alt="Walkers chatting at the Wednesday meetup"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="aspect-[3/4] rotate-2"
          />
        </div>
      </Section>
    </>
  );
}
