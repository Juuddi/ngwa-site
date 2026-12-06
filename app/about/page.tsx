import { ArrowRightIcon, ArrowUpRightIcon, HeartIcon, SparkleIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { handwriting, JournalEntry } from '@/components/journal-entry';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { type MarqueePhoto, PhotoMarquee } from '@/components/photo-marquee';
import { Scrapbook } from '@/components/scrapbook';
import { Section, SectionIntro } from '@/components/section';
import { StoryGlobe } from '@/components/story-globe';
import { type Milestone, StoryTimeline } from '@/components/story-timeline';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { board, founder, marketingCommittee, type Person, walkLeaders } from '@/lib/team';
import { officerRoles, volunteerHours, volunteerRoles } from '@/lib/volunteer';

const page = navEntry('/about');

export const metadata: Metadata = navMetadata(page);

const milestones: readonly Milestone[] = [
  {
    year: '2022',
    title: 'The first walk',
    body: 'Our founder, Maddie, created an Instagram page and invited women to come walk. A group of brave strangers showed up.',
    photo: {
      src: '/photos/story-2022-first-walk.jpg',
      alt: 'The group from the first walk posing downtown with two dogs',
    },
    post: {
      lead: 'First walk',
      caption:
        '👏🏼👟💗⚡ what a great night!! such an incredible group of brave beautiful women showed up tonight + two puppers. We walked & talked & made friends 👏🏼💗 Can’t wait for next week. Who’s coming!?',
      date: 'August 10, 2022',
    },
    wide: true,
  },
  {
    year: '2023',
    title: 'Partners join the journey',
    body: 'Using SweatPals’ platform to track our RSVPs helped elevate our mission and get more women on the trail.',
    photo: { src: '/photos/story-2023-sweatpals.jpg', alt: 'A crowd of walkers gathered by the SweatPals tent' },
  },
  {
    year: '2024',
    title: 'A community grows',
    body: 'Week after week, the community kept growing, online and in person, from a handful of women to hundreds every Wednesday.',
    photo: { src: '/photos/story-2024-crowd.jpg', alt: 'Maddie photographing hundreds of walkers on the lawn' },
  },
  {
    year: '2025',
    title: 'Officially a nonprofit',
    body: 'We became an official 501(c)(3) nonprofit, committed to keeping our walks free and welcoming for years to come.',
    photo: { src: '/photos/story-2025-polaroids.jpg', alt: 'A spread of polaroids from our walks and events' },
    wide: true,
  },
  {
    year: '2026',
    title: 'All in',
    body: 'Four years and 10,000+ women later, we’re building a lasting organization and growing, so no woman has to navigate life alone.',
    photo: {
      src: '/photos/story-2026-all-in.jpg',
      alt: 'A huge crowd of walkers on the lawn with the Austin skyline behind',
    },
  },
];

const alumni: readonly MarqueePhoto[] = [
  { src: '/photos/alumni-03.jpg', alt: 'Volunteers taking a selfie on the bridge at dusk' },
  { src: '/photos/alumni-07.jpg', alt: 'Two volunteers with a camera on a sunny deck' },
  { src: '/photos/alumni-01.jpg', alt: 'Four volunteers and a dog on a night walk' },
  { src: '/photos/alumni-08.jpg', alt: 'A volunteer smiling over her shoulder downtown' },
  { src: '/photos/alumni-11.jpg', alt: 'Volunteers handing out drinks from a cooler', wide: true },
  { src: '/photos/alumni-02.jpg', alt: 'The volunteer team on the boardwalk at night', wide: true },
  { src: '/photos/alumni-04.jpg', alt: 'Two volunteers with a megaphone on the lawn' },
  { src: '/photos/alumni-05.jpg', alt: 'Volunteers behind the check-in table', wide: true },
  { src: '/photos/alumni-06.jpg', alt: 'A row of volunteers in matching pink bags' },
  { src: '/photos/alumni-09.jpg', alt: 'Volunteers in pink on a night walk' },
  { src: '/photos/alumni-10.jpg', alt: 'A volunteer leading a line of walkers on the trail' },
];

// Soft white stars and hearts that twinkle behind the founder quote. Positions are percentages of the quote block.
const sparkles = [
  { kind: 'star', top: '-8%', left: '6%', size: 'size-6', delay: '0s' },
  { kind: 'heart', top: '22%', left: '-2%', size: 'size-5', delay: '1.2s' },
  { kind: 'star', top: '78%', left: '4%', size: 'size-4', delay: '2.1s' },
  { kind: 'star', top: '96%', left: '20%', size: 'size-3', delay: '0.6s' },
  { kind: 'heart', top: '-4%', left: '30%', size: 'size-3', delay: '2.6s' },
  { kind: 'star', top: '-12%', left: '70%', size: 'size-4', delay: '1.6s' },
  { kind: 'heart', top: '10%', left: '93%', size: 'size-6', delay: '0.3s' },
  { kind: 'star', top: '55%', left: '99%', size: 'size-5', delay: '2.3s' },
  { kind: 'heart', top: '92%', left: '86%', size: 'size-4', delay: '1s' },
  { kind: 'star', top: '100%', left: '62%', size: 'size-3', delay: '1.9s' },
] as const;

function Sparkles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {sparkles.map(({ kind, top, left, size, delay }) => {
        const Icon = kind === 'star' ? SparkleIcon : HeartIcon;
        return (
          <Icon
            key={`${top}-${left}`}
            style={{ top, left, animationDelay: delay }}
            className={cn('absolute animate-twinkle fill-white text-white motion-reduce:animate-none', size)}
          />
        );
      })}
    </div>
  );
}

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
        <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink" />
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

// Larger card for the people who lead a team.
function LeadCard({ person }: { person: Person }) {
  const inner = (
    <>
      <Face person={person} className="size-20 text-2xl xl:size-24 xl:text-3xl" />
      <span className="flex flex-1 flex-col gap-1">
        <span className="eyebrow text-berry dark:text-pink">{person.role}</span>
        <span className="font-heading text-2xl">{person.name}</span>
        {person.href ? <span className="text-sm text-muted-foreground">Connect with me</span> : null}
      </span>
      {person.href ? (
        <ArrowUpRightIcon className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink" />
      ) : null}
    </>
  );
  const cls =
    'group flex items-center gap-4 rounded-3xl border-2 border-pink/60 bg-pink/10 p-4 pr-5 xl:gap-5 xl:p-5 xl:pr-6';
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

// One volunteer team: leads on large cards, everyone else on chips.
function Team({ title, intro, people }: { title: string; intro: string; people: readonly Person[] }) {
  const leads = people.filter(p => p.lead);
  const members = people.filter(p => !p.lead);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-3xl">{title}</h3>
        <p className="text-lg text-muted-foreground">{intro}</p>
      </div>
      {leads.length > 0 ? (
        <div className={cn('grid gap-4', leads.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3')}>
          {leads.map(person => (
            <LeadCard key={person.name} person={person} />
          ))}
        </div>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {members.map(person => (
          <PersonChip key={person.name} person={person} />
        ))}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our story · Since 2022" title={page.title} image={{ src: '/photos/hero-about.jpg' }}>
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">{page.description}</p>
      </PageHero>

      {/* Our story. */}
      <Section className="overflow-hidden" innerClassName="gap-16 lg:gap-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-berry dark:text-pink">Our story</p>
            <h2 className="text-5xl leading-[0.98] md:text-7xl">
              Strangers become <em>friends</em>.
            </h2>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              No Girl Walks Alone is an Austin-based nonprofit bringing women together through free, welcoming weekly
              walks. Here&apos;s how a simple invitation became something so much bigger.
            </p>
          </div>
          {/* A walker's words on a taped note, in the scrapbook's hand. */}
          <figure className="relative mx-auto w-full max-w-sm rotate-2 rounded-sm bg-white px-8 pt-10 pb-7 text-charcoal shadow-[0_20px_40px_-24px_rgb(43_37_32/0.55)] lg:mx-0 lg:justify-self-end">
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-pink/40" />
            <blockquote className={cn('text-4xl leading-tight text-berry md:text-5xl', handwriting.className)}>
              &ldquo;I needed this more than I knew.&rdquo;
            </blockquote>
            <figcaption className="eyebrow mt-4 text-charcoal/60">
              Words we hear from our walkers almost every week
            </figcaption>
          </figure>
        </div>

        <StoryTimeline milestones={milestones} />

        <div className="grid items-center gap-12 lg:grid-cols-[22.5rem_1fr_13.75rem] lg:gap-8">
          <Scrapbook className="mx-auto w-full max-w-[22.5rem]" />
          <div className="flex flex-col gap-4 text-center">
            <h3 className="text-4xl leading-tight md:text-5xl">You&apos;re part of our story.</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Whether you&apos;ve been walking with us since the beginning, following along online or just found us,
              thank you for being here. We can&apos;t wait to write the next chapter with you.
            </p>
          </div>
          <StoryGlobe className="mx-auto max-w-56 lg:max-w-none" />
        </div>
      </Section>

      {/* Founder. */}
      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-24 md:px-8 lg:gap-16 lg:py-32">
          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
            <Sparkles />
            <p className="eyebrow">Meet the founder</p>
            <blockquote className="font-heading text-4xl leading-[1.05] text-balance italic md:text-5xl">
              &ldquo;{founder.quote}&rdquo;
            </blockquote>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Drone footage of the group on the bridge; the poster stands in for reduced motion. */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-[0_24px_60px_-30px_rgb(43_37_32/0.6)] lg:aspect-auto lg:min-h-[38rem]">
              <Photo
                src="/photos/about-drone-poster.jpg"
                alt="A No Girl Walks Alone group on the bridge over Lady Bird Lake with the Austin skyline behind them"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="absolute inset-0"
              />
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/photos/about-drone-poster.jpg"
                aria-hidden
                className="absolute inset-0 size-full object-cover motion-reduce:hidden"
              >
                <source src="/video/about-drone.mp4" type="video/mp4" />
              </video>
            </div>
            <JournalEntry {...founder.journal} />
          </div>
        </div>
      </section>

      {/* Team. */}
      <Section>
        <SectionIntro eyebrow="Meet the team" title="The people behind every walk">
          <p>
            We&apos;re 100% volunteer-run, and it takes a lot of talent to make it look this easy. Our team brings
            together board members, walk leaders, operations and admin pros, grant writers, fundraisers, event planners
            and content creators: women with very different skill sets who all believe in this mission and give their
            time to move it forward.
          </p>
        </SectionIntro>

        <div className="flex flex-col gap-6">
          <h3 className="text-3xl">Board of directors</h3>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.7fr_1fr_1fr]">
            <a
              href={founder.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-6 rounded-3xl bg-linear-to-br from-charcoal from-40% to-berry/70 p-4 text-cream transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center md:col-span-2 xl:col-span-1"
            >
              <Photo
                src={founder.photo}
                alt=""
                sizes="(min-width: 640px) 16rem, 100vw"
                position="center 30%"
                className="aspect-[4/5] w-full shrink-0 rounded-2xl sm:w-2/5"
              />
              <span className="flex flex-col items-start gap-3 px-3 pb-3 sm:p-0">
                <Badge className="h-auto px-3 py-1 font-mono tracking-wider uppercase">{founder.role}</Badge>
                <span className="font-heading text-4xl">{founder.name}</span>
                <span className="eyebrow text-pink">Hometown — {founder.hometown}</span>
                <span className="mt-2 flex items-center gap-1 font-medium text-pink underline-offset-4 group-hover:underline">
                  Connect with Maddie <ArrowUpRightIcon className="size-4" />
                </span>
              </span>
            </a>
            {board.map(person => (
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
                <span className="mt-auto flex flex-col gap-1">
                  <span className="font-heading text-3xl">{person.name}</span>
                  <span className="text-sm text-cream/70">{person.role}</span>
                  <span className="eyebrow mt-2 text-pink">Hometown — {person.hometown}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <Team
          title="Walk Leader Team"
          intro="The friendly faces who welcome you every Wednesday."
          people={walkLeaders}
        />

        <Team
          title="Marketing & Storytelling Team"
          intro="The creatives and coordinators who share our story, move our mission forward and explore new opportunities for our community."
          people={marketingCommittee}
        />
      </Section>

      {/* Alumni. */}
      <section className="flex flex-col gap-12 pb-20 lg:pb-28">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-6 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
          <SectionIntro eyebrow="With gratitude" title="Our alumni volunteers" />
          <p className="text-lg leading-relaxed text-muted-foreground">
            We&apos;re so grateful for everyone who has given their time, energy and heart to this community. Four years
            of No Girl Walks Alone has been a cumulative effort of women passionate about our mission. Thank you for
            helping us build what No Girl Walks Alone is today.
          </p>
        </div>
        <PhotoMarquee photos={alumni} />
      </section>

      {/* Get involved. */}
      <Section className="bg-muted" innerClassName="gap-16 lg:gap-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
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
              scenes and beside one another. Our volunteers are the heartbeat of this community, turning ideas into
              action and helping every walk, event, and initiative come to life. We&apos;re endlessly grateful for the
              time, care, and energy they pour into making this mission real.
            </p>
            <p>
              Most of our volunteers start in one of three roles. No experience needed, just a love for this community
              and a willingness to show up.
            </p>
          </SectionIntro>
          <div className="grid grid-cols-2 gap-4">
            <Photo
              src="/photos/volunteer-team-picnic.jpg"
              alt="Volunteers sharing a picnic in the park"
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
        </div>

        <div className="flex flex-col gap-8">
          <h3 className="text-4xl leading-none md:text-5xl">Ways to volunteer</h3>
          <ul className="grid gap-5 md:grid-cols-3">
            {volunteerRoles.map(role => (
              <li key={role.name}>
                <Link
                  href="/volunteer#roles"
                  className="group flex h-full flex-col gap-4 rounded-3xl bg-card p-3 pb-5 text-card-foreground shadow-[0_10px_30px_rgb(43_37_32/0.07)] ring-1 ring-transparent transition-shadow hover:ring-pink"
                >
                  <Photo
                    {...role.photo}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="aspect-[3/2] w-full rounded-2xl"
                  />
                  <span className="flex flex-col gap-2 px-3">
                    <span className="font-heading text-3xl leading-none">{role.name}</span>
                    <span className="leading-snug text-muted-foreground">{role.short}</span>
                    <span className="eyebrow text-berry dark:text-pink">{volunteerHours}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button size="xl" className="w-full sm:w-auto" render={<Link href="/volunteer" />} nativeButton={false}>
              Meet the roles <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <p className="text-lg text-muted-foreground">See what each role involves, then submit your interest.</p>
          </div>
        </div>
      </Section>

      {/* Leadership team teaser. */}
      <section className="bg-berry text-cream">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="flex flex-col items-start gap-4">
            <p className={cn('text-3xl leading-none text-cream/80', handwriting.className)}>
              want to be even more involved?
            </p>
            <h2 className="text-5xl leading-[0.98] md:text-6xl">Join our leadership team.</h2>
            <p className="text-lg leading-relaxed text-cream/85">
              We&apos;re growing, and we&apos;re opening officer roles for people ready to help run No Girl Walks Alone.
              They&apos;re bigger roles, about 10+ hours a week.
            </p>
            <Button
              size="xl"
              variant="onCharcoal"
              className="mt-3 h-auto min-h-12 w-full py-3 whitespace-normal sm:w-auto"
              render={<Link href="/volunteer#leadership" />}
              nativeButton={false}
            >
              See the leadership roles <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
          <ol className="flex flex-col gap-3">
            {officerRoles.map((role, i) => (
              <li key={role.name} className="flex items-baseline gap-4 border-b border-cream/20 pb-3 text-lg">
                <span aria-hidden className={cn('min-w-7 text-2xl text-cream/80', handwriting.className)}>
                  0{i + 1}
                </span>
                {role.name}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
