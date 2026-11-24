import { ArrowDownIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { InterestButton, LocalInquiryForm } from '@/components/local-forms';
import { LocalGuide } from '@/components/local-guide';
import { Marquee } from '@/components/marquee';
import { PageHero } from '@/components/page-hero';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';

// Two NGWA briefs on one page: Local Partnerships (for Austin businesses and nonprofits) first, then the
// Austin Local Guide (for walkers) at #guide. The guide lives in components/local-guide.tsx.

const page = navEntry('/local-partnerships');

export const metadata: Metadata = navMetadata(page);

// TBD (client): values NGWA still has to confirm. Anything null is left off the page until it is filled in.
const tbd = {
  guidePrice: null as string | null, // "Starting at $[X]/month"
  eventPrice: null as string | null, // "Starting at $[X] per event"
  newsletterSubscribers: null as string | null, // "sent to [X,XXX] subscribers"
  groupPhotoReach: null as string | null, // "Our group photos typically reach [X,XXX] people."
};

// Wordmarks until NGWA supplies logo files. Confirm each spelling (e.g. "SPIbelt") and permission to list.
const partners = ['YMCA', 'Breeze Dental', 'Farhouse Real Estate Group', 'SPIbelt', 'Jet Set Pilates'];

const card = 'flex flex-col items-start gap-5 rounded-3xl bg-card p-7 ring-1 ring-border md:p-10';
const tag = 'eyebrow text-berry dark:text-pink';
const strong = 'text-foreground';

export default function LocalPartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow={page.title}
        title="Let’s grow Austin together."
        image={{ src: '/photos/hero-walk.jpg' }}
        className="[&>div]:md:pt-40 [&>div]:md:pb-16"
      >
        <p className="max-w-2xl text-xl leading-relaxed text-cream/75">
          Every week, women from all over Austin,{' '}
          <strong className="text-cream">many of them brand new to the city</strong>, walk with us to find friends,
          community and their new favorite spots. We&apos;d love to help them find yours.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="xl" render={<a href="#ways" />} nativeButton={false}>
            See ways to partner <ArrowDownIcon />
          </Button>
          <Button size="xl" variant="onDark" render={<a href="#guide" />} nativeButton={false}>
            View our local guide
          </Button>
        </div>
      </PageHero>

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro eyebrow="A quick note from us" title="A quick note before you scroll" />
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            We hear from local businesses <strong className={strong}>every single day</strong>, and we love it.
            Supporting the Austin community is part of who we are. Since we&apos;re a small, mostly volunteer team, we
            can&apos;t say yes to every individual request. Instead, we&apos;ve put real thought into{' '}
            <strong className={strong}>a few clear ways your business can get involved.</strong>
          </p>
          <p>
            Take a look below, find the option that fits, and tell us about it using the form at the bottom.{' '}
            <strong className={strong}>The more details you share, the faster we can say yes.</strong>
          </p>
        </div>
      </Section>

      <section className="bg-charcoal text-cream">
        <p className="eyebrow px-5 pt-10 text-center text-cream/70">Local businesses we&apos;ve partnered with</p>
        <Marquee items={partners} />
      </section>

      <Section id="ways">
        <SectionIntro eyebrow="For local businesses and nonprofits" title="Ways to plug in" />
        <ol className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
          <li className={card}>
            <p className={tag}>Most popular · Paid</p>
            <h3 className="text-4xl leading-tight text-foreground">1. Local Guide Feature</h3>
            <p className="font-semibold text-foreground">
              {tbd.guidePrice && `Starting at ${tbd.guidePrice}/month · `}6-month minimum
            </p>
            <p>
              Get your business in front of women who are actively looking for new places to love in Austin. For six
              months, you&apos;ll receive:
            </p>
            <ul className="flex list-disc flex-col gap-2 pl-6">
              <li>
                <strong className={strong}>A featured spot on our Austin Local Guide</strong>, the go-to page for women
                settling into the city
              </li>
              <li>
                <strong className={strong}>A feature in our monthly newsletter</strong>
                {tbd.newsletterSubscribers && `, sent to ${tbd.newsletterSubscribers} subscribers`}
              </li>
              <li>
                <strong className={strong}>
                  One walk group photo &ldquo;presented by&rdquo; your business each month
                </strong>
                , with your business tagged.
                {tbd.groupPhotoReach && ` Our group photos typically reach ${tbd.groupPhotoReach} people.`}
              </li>
            </ul>
            <p>It&apos;s marketing that feels authentic to our community, because it comes from us.</p>
            <InterestButton option="guide">I&apos;m interested</InterestButton>
          </li>
          <li className={card}>
            <p className={tag}>Trade</p>
            <h3 className="text-4xl leading-tight text-foreground">2. Treat Our Team</h3>
            <p>
              Our walk leaders and board volunteer their time every single week. If your business offers a service, like
              facials, fitness classes or a great meal, <strong className={strong}>we&apos;re open to a trade</strong>:
              you treat members of our team, and we share the experience with our community on social media.
            </p>
            <p className="rounded-2xl bg-muted p-5 text-base">
              <strong className={strong}>Interested? Tell us:</strong> what you&apos;d like to offer, how many of our
              team can attend, what content you&apos;re hoping for and what your goal is.
            </p>
            <InterestButton option="trade">Propose a trade</InterestButton>
          </li>
          <li className={card}>
            <p className={tag}>Paid · Limited spots</p>
            <h3 className="text-4xl leading-tight text-foreground">3. Event Partner Spot</h3>
            {tbd.eventPrice && <p className="font-semibold text-foreground">Starting at {tbd.eventPrice} per event</p>}
            <p>
              A few times a year, we host <strong className={strong}>larger community events</strong> with dedicated
              spots for local businesses to show up, share what they do and meet our community in person. Spots are
              limited, and dates are announced throughout the year.
            </p>
            <InterestButton option="event">Get notified about events</InterestButton>
          </li>
          <li className={card}>
            <p className={tag}>For nonprofits</p>
            <h3 className="text-4xl leading-tight text-foreground">4. Nonprofit Collaborations</h3>
            <p>
              We love teaming up with fellow Austin nonprofits on{' '}
              <strong className={strong}>partner walks and community events</strong>, like a trail cleanup walk. To help
              us say yes, please come with a plan:{' '}
              <strong className={strong}>the date, what the event is, and how you&apos;ll handle operations</strong>{' '}
              (sign-ups, setup, supplies, etc.).
            </p>
            <InterestButton option="nonprofit">Pitch a collaboration</InterestButton>
          </li>
        </ol>
      </Section>

      <Section className="bg-charcoal text-cream" innerClassName="gap-6">
        <h2 className="max-w-4xl text-5xl leading-[0.98] md:text-6xl">Want to show up at a walk with your product?</h2>
        <p className="max-w-2xl text-lg leading-relaxed text-cream/75">
          Product sampling, tabling and on-site activations at our walks take{' '}
          <strong className="text-cream">a lot of planning and team effort</strong>, so we handle them through our brand
          partnerships program.
        </p>
        <p>
          <Link
            href="/brand-partnerships"
            className="font-semibold text-pink underline decoration-2 underline-offset-4"
          >
            Explore Brand Partnerships →
          </Link>
        </p>
      </Section>

      <Section innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionIntro
          eyebrow="Here to grow your network?"
          title="Photographer, realtor, coach or small business owner? Come walk with us!"
        />
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            No Girl Walks Alone exists because <strong className={strong}>real friendships happen naturally</strong>,
            one conversation at a time. It&apos;s one of the best ways in Austin to meet people, and we know that some
            of those connections might turn into clients, collaborators or referrals. We love that for you!
          </p>
          <p>
            The best way to share what you do is the same way everyone else connects:{' '}
            <strong className={strong}>show up, walk, and get to know people.</strong> Conversations will happen on
            their own.
          </p>
          <p className="rounded-2xl border-2 border-foreground p-6 font-semibold text-foreground">
            To keep our walks a welcoming space for everyone, handing out flyers, business cards, promotional materials
            or event invitations at our walks is not allowed.
          </p>
          <p className="text-base">Thank you for helping us keep the walks about connection.</p>
        </div>
      </Section>

      <Section id="inquiry" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionIntro eyebrow="Get in touch" title="Tell us about your business">
          <p>Pick the option that fits and share as many details as you can.</p>
        </SectionIntro>
        <LocalInquiryForm />
      </Section>

      <LocalGuide />
    </>
  );
}
