import { ArrowUpRightIcon, CheckIcon, PlusIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { handwriting } from '@/components/journal-entry';
import { PageHero } from '@/components/page-hero';
import { PhoneFrame } from '@/components/phone-frame';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { type TeamSlide, TeamCarousel } from '@/components/team-carousel';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { volunteerFormUrl } from '@/lib/walks';

const page = navEntry('/volunteer');

export const metadata: Metadata = navMetadata(page);

// One "Submit Your Interest" form covers every role and the leadership notification list.
const leadershipFormUrl = volunteerFormUrl;

const traits = [
  'Is organized, reliable and follows through',
  'Cares deeply about building community',
  'Brings positive energy and creative ideas to the table',
  'Can commit time and show up consistently',
];

const roles = [
  {
    name: 'Walk Leader',
    photo: {
      src: '/photos/volunteer-role-walk-leader.jpg',
      alt: 'Two walk leaders laughing and waving under an umbrella on the trail',
      position: 'center 42%',
    },
    text: 'The heart of every Wednesday. Give the opening announcements, lead and facilitate the walk, and keep everyone safe along the way.',
  },
  {
    name: 'Content Creator',
    photo: {
      src: '/photos/volunteer-role-content-creator.jpg',
      alt: 'A volunteer filming two walkers with their pink tote bags at an event',
      position: 'center 45%',
    },
    text: 'Capture the photos and videos that tell our story on social media. Your phone is all you need, and we’ll teach you the rest.',
  },
  {
    name: 'Event Support',
    photo: {
      src: '/photos/volunteer-role-event-support.jpg',
      alt: 'A volunteer at the check-in table handing a walker her pink wristband',
      position: 'center 60%',
    },
    text: 'Tap in when we need extra hands at events, from running the check-in table to helping everything run smoothly.',
  },
];

const needs = [
  '18 or older',
  'A love for this community',
  'No experience needed. We provide training and orientation.',
];
const perks = ['Volunteer social events', 'NGWA merch', 'Leadership experience', 'A reference letter for your resume'];

// TBD (client): placeholder officer titles and descriptions.
const officerRoles = [
  { name: 'Marketing Project Manager', text: 'Plans and runs our campaigns across social, email and the website.' },
  { name: 'Impact Reporting Manager', text: 'Tracks our reach and shares the story of our impact with supporters.' },
  { name: 'Partnerships Manager', text: 'Builds relationships with local businesses and brand partners.' },
  { name: 'Volunteer Coordinator', text: 'Recruits, trains and supports our growing volunteer team.' },
  { name: 'Events Manager', text: 'Plans our socials, workshops and signature events.' },
];

// What being on the team looks like: a walk, content day, training, a rainy walk, a social, a shoot.
const teamSlides: TeamSlide[] = [
  { video: 'volunteer-team-walk', alt: 'Walk leaders heading across the bridge toward downtown Austin' },
  {
    src: '/photos/volunteer-team-content-day.jpg',
    alt: 'Two volunteers taking a selfie on their way to a content shoot',
    position: '40% center',
  },
  {
    src: '/photos/volunteer-team-leader-training.jpg',
    alt: 'New walk leaders on the bridge with the Austin skyline behind them',
    position: 'center 70%',
  },
  {
    src: '/photos/volunteer-team-rain-walk.jpg',
    alt: 'Volunteers laughing as they walk through a downpour by the lake',
  },
  { src: '/photos/volunteer-team-picnic.jpg', alt: 'Volunteers sharing a picnic in the park', position: 'center 60%' },
  { video: 'volunteer-team-shoot', alt: 'Three volunteers filming on the bridge at sunset' },
];

const faqs = [
  {
    q: 'Do I need experience?',
    a: 'No experience needed. What matters is a willingness to learn and a commitment to showing up. Walk Leaders should also be comfortable speaking in front of a group and welcoming new people. We’ll train you on the rest.',
  },
  {
    q: 'How much time does it take?',
    a: 'Most volunteers give 3 to 5 hours a month. The minimum is 3 hours: one walk and one team meeting each month. Some choose to give up to 10.',
  },
  {
    q: 'I just moved to Austin. Can I still volunteer?',
    a: 'Yes! Many of our volunteers are new to the city. Volunteering is one of the fastest ways to find your people here.',
  },
  {
    q: 'How old do I need to be?',
    a: 'Volunteers must be 18 or older.',
  },
  {
    q: 'Do I need a professional camera to be a Content Creator?',
    a: 'No. Your phone camera is perfect. We’ll show you what to capture and how we share it.',
  },
  {
    q: 'Can I help in more than one role?',
    a: 'Yes. If you’re new to No Girl Walks Alone, we recommend starting as a Walk Leader, since it’s the foundation of everything we do. Once you’re settled in, we’re open to you helping in more than one area.',
  },
  {
    q: 'What is the selection process like?',
    a: 'We’re grateful to receive so many applications each time we bring on new volunteers. Because of our team’s capacity, we aren’t able to move forward with everyone, but we truly encourage you to apply. Let us know on the form if you’d like us to revisit your application in a future volunteer wave.',
  },
  {
    q: 'What do volunteers get?',
    a: 'Volunteer social events, NGWA merch, leadership experience and a reference letter, plus a community of women who show up for each other.',
  },
];

function ApplyButton({ variant }: { variant?: 'onPink' }) {
  return (
    <Button
      size="xl"
      variant={variant ?? 'default'}
      render={<a href={volunteerFormUrl} target="_blank" rel="noopener noreferrer" />}
      nativeButton={false}
    >
      Submit your interest <ArrowUpRightIcon data-icon="inline-end" />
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

      <Section innerClassName="grid gap-12 pb-12 lg:grid-cols-2 lg:gap-20 lg:pb-16">
        <SectionIntro
          eyebrow="Join the movement"
          title={
            <>
              Volunteer <em>with us</em>.
            </>
          }
        >
          <p>
            No Girl Walks Alone thrives because of the people who give their time, energy and ideas to make it happen.
          </p>
          <p>
            We welcome people from all backgrounds and skill sets to apply. Whether you&apos;re drawn to leading walks,
            creating content or helping at events, there&apos;s a place for you here.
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

      <Section className="bg-muted" innerClassName="gap-10 pt-12 lg:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
          <SectionIntro eyebrow="Our nonprofit structure" title="Built entirely by volunteers">
            <p>
              No Girl Walks Alone is a 501(c)(3) nonprofit. Every walk, event and initiative is made possible by
              volunteers who give their time and heart to the mission.
            </p>
          </SectionIntro>
          <TeamCarousel slides={teamSlides} className="w-full max-w-lg justify-self-center lg:justify-self-end" />
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {roles.map((role, i) => (
            <li
              key={role.name}
              className="flex flex-col overflow-hidden rounded-3xl border-t-4 border-berry bg-card ring-1 ring-border dark:border-pink"
            >
              <Photo
                {...role.photo}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[16/10] w-full rounded-none"
              />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-baseline gap-3">
                  <span className={cn('text-2xl leading-none text-berry dark:text-pink', handwriting.className)}>
                    0{i + 1}
                  </span>
                  <h3 className="text-3xl leading-none">{role.name}</h3>
                </div>
                <p className="leading-relaxed text-muted-foreground">{role.text}</p>
                <span className="eyebrow mt-auto pt-1 text-berry dark:text-pink">3–5 hrs / month</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-x-10 gap-y-4 rounded-3xl bg-background px-6 py-5 ring-1 ring-border md:grid-cols-2">
          {[
            { title: 'What you need', items: needs },
            { title: 'What you get', items: perks },
          ].map(group => (
            <div key={group.title} className="flex flex-col gap-2">
              <p className="eyebrow text-berry dark:text-pink">{group.title}</p>
              <ul className="flex flex-col gap-1.5">
                {group.items.map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-berry dark:text-pink" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section innerClassName="py-14 lg:py-16">
        <figure className="mx-auto flex max-w-4xl flex-col items-center gap-10 md:flex-row md:gap-16">
          <PhoneFrame
            src="/photos/volunteer-chelliece.jpg"
            alt="Chelliece talking to the camera on the trail by the lake"
            sizes="14rem"
            island={false}
            className="w-52 -rotate-2 md:w-56"
          >
            <div aria-hidden className="absolute inset-x-0 top-3 flex justify-center">
              <span className="flex items-center gap-1.5 rounded-md bg-charcoal/60 px-2 py-0.5 font-mono text-xs text-cream">
                <span className="size-2 animate-pulse rounded-full bg-destructive motion-reduce:animate-none" />
                00:42
              </span>
            </div>
            <div aria-hidden className="absolute inset-x-0 bottom-4 flex justify-center">
              <span className="flex size-12 items-center justify-center rounded-full ring-4 ring-cream">
                <span className="size-5 rounded-md bg-destructive" />
              </span>
            </div>
          </PhoneFrame>
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
            <span aria-hidden className="font-heading text-6xl leading-[0.5] text-pink">
              &ldquo;
            </span>
            <blockquote className="flex flex-col gap-4 font-heading text-xl leading-snug md:text-2xl">
              <p>
                Being a walk leader has boosted my self-confidence and my public speaking skills. It&apos;s a great
                opportunity to be with a group of like-minded women, learn inside a nonprofit and meet a lot of cool,
                empowering people.
              </p>
              <p>
                Before I led my first walk, I shadowed other walk leaders and asked a lot of questions. If you&apos;re
                nervous about joining, just show up as yourself. The team supports you in your volunteer role.
              </p>
            </blockquote>
            <figcaption className="eyebrow text-berry dark:text-pink">Chelliece, Walk Leader</figcaption>
          </div>
        </figure>
      </Section>

      <section className="bg-charcoal text-cream">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-20 md:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
            <div className="flex flex-col gap-3">
              <p className={cn('text-3xl leading-none text-pink', handwriting.className)}>
                want to be even more involved?
              </p>
              <h2 className="text-5xl leading-[0.98] md:text-6xl">Join our leadership team.</h2>
            </div>
            <div className="flex flex-col items-start gap-5">
              <p className="text-lg leading-relaxed text-cream/85">
                Officer positions open <strong className="text-cream">January 1, 2027</strong>. These are bigger roles,
                about <strong className="text-cream">10+ hours a week</strong>, for people ready to help run and grow No
                Girl Walks Alone.
              </p>
              <Button
                size="xl"
                variant="onCharcoal"
                render={<a href={leadershipFormUrl} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
              >
                Get notified when they open <ArrowUpRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {officerRoles.map(role => (
              <li key={role.name} className="flex flex-col gap-3 rounded-3xl bg-cream/8 p-6 ring-1 ring-cream/15">
                <span className="eyebrow text-pink">Opens Jan 1</span>
                <h3 className="text-2xl leading-tight">{role.name}</h3>
                <p className="text-sm leading-relaxed text-cream/75">{role.text}</p>
                <span className="eyebrow mt-auto pt-2 text-cream/60">10+ hrs / week</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section innerClassName="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionIntro eyebrow="FAQ" title="Questions, answered.">
          <p>Still wondering about something? Submit your interest and ask us anything.</p>
        </SectionIntro>
        <div className="flex flex-col">
          {faqs.map(f => (
            <details key={f.q} className="group border-b border-border py-5 first:pt-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-2xl leading-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon className="size-6 shrink-0 text-berry transition-transform group-open:rotate-45 dark:text-pink" />
              </summary>
              <p className="pt-3 text-lg leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section id="apply" className="on-pink bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8 lg:py-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-4xl leading-none md:text-5xl">Ready to join the team?</h2>
            <p className="text-lg">Tell us which role you&apos;re drawn to on the interest form.</p>
          </div>
          <ApplyButton variant="onPink" />
        </div>
      </section>
    </>
  );
}
