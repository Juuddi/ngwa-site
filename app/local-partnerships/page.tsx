import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { InterestButton, InterestLink, LocalInquiryForm } from '@/components/local-forms';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { navEntry, navMetadata } from '@/lib/nav';
import { cn } from '@/lib/utils';

// How Austin businesses and nonprofits can work with NGWA. The Austin Local Guide for walkers is its own page at
// /local-guide.

const page = navEntry('/local-partnerships');

export const metadata: Metadata = navMetadata(page);

// TBD (client): values NGWA still has to confirm. Anything null is left off the page until it is filled in.
const tbd = {
  guidePrice: null as string | null, // "Starting at $[X]/month"
  eventPrice: null as string | null, // "Starting at $[X] per event"
  newsletterSubscribers: null as string | null, // "sent to [X,XXX] subscribers"
  groupPhotoReach: null as string | null, // "Our group photos typically reach [X,XXX] people."
};

// Partner photos in the client's order. They were hand-cropped to keep both the people and the logo in frame, so
// the strip shows each one whole at its own width instead of cropping it to a tile.
const partnerPhotos: readonly { n: string; alt: string; wide?: boolean }[] = [
  { n: '01', alt: 'Partners handing out treats to walkers under the trees', wide: true },
  { n: '08', alt: 'A local food truck serving at a walk' },
  { n: '02', alt: 'Two women chatting across a table set with flowers', wide: true },
  { n: '05', alt: 'A partner trying a product on a walker’s arm' },
  { n: '04', alt: 'A pilates studio team behind their table' },
  { n: '06', alt: 'A partner welcoming a walker at her table' },
  { n: '03', alt: 'Walkers gathered around a partner’s table', wide: true },
  { n: '15', alt: 'A partner smiling behind her table' },
  { n: '10', alt: 'A boxing coach holding pads for a walker' },
  { n: '07', alt: 'A bracelet being fitted at a partner’s table' },
  { n: '12', alt: 'Two walkers toasting with iced lattes', wide: true },
  { n: '11', alt: 'Walkers chatting with a partner over flowers and fruit', wide: true },
  { n: '09', alt: 'A partner greeting walkers beside a mirror' },
  { n: '14', alt: 'Two YMCA team members at their table' },
  { n: '13', alt: 'A partner setting up her table in the plaza' },
];

const card = 'flex flex-col items-start gap-5 rounded-3xl bg-card p-7 ring-1 ring-border md:p-10';
const tag = 'eyebrow text-berry dark:text-pink';
const strong = 'text-foreground';

// The floating cards beside the Local Guide Feature.
const floating =
  'absolute animate-[local-float_7s_ease-in-out_infinite] rounded-2xl shadow-[0_2px_4px_rgb(0_0_0/0.05),0_20px_40px_-22px_rgb(43_37_32/0.55)] motion-reduce:animate-none';
const mockKicker = 'text-[0.62rem] font-bold tracking-[0.14em] uppercase';
const chip =
  'absolute bottom-4 left-4 rounded-full bg-card px-4 py-2 font-heading text-berry shadow-[0_8px_20px_-10px_rgb(0_0_0/0.4)] dark:text-pink';
const productCard = 'flex flex-col items-start gap-3 rounded-3xl border p-7';
const productLink =
  'mt-auto inline-flex items-center gap-2 font-semibold text-pink underline decoration-2 underline-offset-4';

const tape =
  'absolute -top-3 h-[26px] w-[86px] bg-butter/80 [clip-path:polygon(3%_0,97%_4%,100%_50%,96%_100%,2%_96%,0_50%)]';

function PartnerPhotos() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {partnerPhotos.map(photo => (
        <li key={photo.n} className="shrink-0">
          <Image
            src={`/photos/local-partner-${photo.n}.jpg`}
            alt={hidden ? '' : photo.alt}
            width={photo.wide ? 900 : 600}
            height={photo.wide ? 600 : 900}
            sizes="375px"
            className="h-[250px] w-auto rounded-[0.9rem] bg-cream/5"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className="flex w-max animate-[marquee_70s_linear_infinite] hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

// What a Local Guide Feature gets you: a guide listing, a newsletter mention and a "presented by" walk photo.
// Decorative, so hidden from assistive tech. The Instagram mock shows no like or view counts on purpose.
function FeatureMocks() {
  return (
    <div aria-hidden className="relative mx-auto hidden h-[570px] w-[380px] lg:block">
      <div className={cn(floating, '-top-[175px] -left-[45px] z-30 w-[265px] -rotate-4 bg-card p-4')}>
        <p className={cn(mockKicker, 'text-berry dark:text-pink')}>Austin Local Guide</p>
        <Photo src="/photos/local-partner-12.jpg" alt="" sizes="265px" className="mt-2 aspect-[4/3] rounded-lg" />
        <p className="mt-2 font-heading text-xl leading-tight">📍 Your business</p>
        <p className="mt-0.5 text-[0.82rem] text-muted-foreground">Best spot for lattes</p>
        <div className="mt-3 flex flex-col gap-0.5 border-t border-dashed border-foreground/20 pt-2.5">
          <span className={cn(mockKicker, 'text-pink')}>Must-try</span>
          <span className="font-heading">Birthday cake latte 🎂</span>
        </div>
        <span className="absolute -top-2.5 -right-3 rotate-8 rounded-full bg-pink px-2.5 py-1 text-[0.68rem] font-bold text-charcoal">
          Featured
        </span>
      </div>

      <div
        className={cn(
          floating,
          '-top-5 -right-10 z-10 w-[235px] rotate-5 bg-[color-mix(in_oklab,var(--color-pink)_12%,var(--card))] p-4 pl-[4.4rem] [animation-delay:-2.3s]'
        )}
      >
        <p className={cn(mockKicker, 'text-berry dark:text-pink')}>✉ Monthly newsletter</p>
        <p className="mt-1.5 font-heading text-[1.05rem] leading-tight">This month we’re loving…</p>
        <span className="mt-2 block h-1.5 rounded-full bg-foreground/10" />
        <span className="mt-2 block h-1.5 w-3/5 rounded-full bg-foreground/10" />
        <p className="mt-2 text-[0.78rem] font-bold text-pink">♡ Your business</p>
      </div>

      {/* Instagram's own look, so its colors are fixed and don't follow the theme. */}
      <div
        className={cn(
          floating,
          'bottom-0 left-[120px] z-20 w-[240px] rotate-[2.5deg] overflow-hidden rounded-xl bg-white font-sans text-neutral-900 [animation-delay:-4.6s]'
        )}
      >
        <div className="flex items-center gap-2 px-2.5 py-2">
          <span className="grid size-6 place-items-center rounded-full bg-pink text-xs text-white shadow-[0_0_0_2px_#fff,0_0_0_3.5px_#d62976]">
            ♡
          </span>
          <span className="flex flex-1 flex-col text-[0.72rem] leading-tight font-bold">
            nogirlwalksalone
            <span className="text-[0.62rem] font-normal text-neutral-500">Austin, Texas</span>
          </span>
          <span className="text-[0.6rem] tracking-wider text-neutral-700">•••</span>
        </div>
        <Photo
          src="/photos/local-instagram.jpg"
          alt=""
          sizes="240px"
          position="50% 70%"
          className="aspect-[4/3] rounded-none"
        />
        <div className="flex gap-2.5 px-2.5 pt-2 pb-1 [&>svg]:size-5 [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.8] [&>svg]:[stroke-linecap:round] [&>svg]:[stroke-linejoin:round]">
          <svg viewBox="0 0 24 24" className="fill-[#ff3040]! stroke-[#ff3040]!">
            <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zm0 0v8.5l-3.2-2.4" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M22 3 9.2 10.1M22 3l-7 18-3.8-8.8L2 8.9z" />
          </svg>
          <svg viewBox="0 0 24 24" className="ml-auto">
            <path d="M6 3h12v18l-6-4.5L6 21z" />
          </svg>
        </div>
        <p className="px-2.5 pt-1 pb-3 text-[0.72rem] leading-snug">
          <strong>nogirlwalksalone</strong> This week’s walk presented by{' '}
          <span className="font-semibold text-[#00376b]">@yourbusiness</span> ♡
        </p>
      </div>
    </div>
  );
}

export default function LocalPartnershipsPage() {
  return (
    <>
      {/* Extra bottom padding leaves room for the taped note that overlaps the hero. */}
      <PageHero
        eyebrow={page.title}
        title="Let’s grow Austin together."
        image={{ src: '/photos/local-hero.jpg', position: '50% 55%' }}
        className="[&>div]:pb-26 [&>div]:md:pt-40 [&>div]:md:pb-26"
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
          <Button size="xl" variant="onDark" render={<Link href="/local-guide" />} nativeButton={false}>
            View our local guide
          </Button>
        </div>
      </PageHero>

      <section className="relative z-10 -mt-18 overflow-x-clip">
        <div className="mx-auto w-full max-w-7xl px-5 pb-10 md:px-8">
          <div className="relative mx-auto flex max-w-[34rem] -rotate-[1.4deg] flex-col gap-2.5 rounded-sm bg-card px-6 pt-6 pb-5 text-card-foreground shadow-[0_2px_3px_rgb(0_0_0/0.06),0_22px_40px_-22px_rgb(43_37_32/0.55)] lg:mr-[8%]">
            <span aria-hidden className={cn(tape, '-left-6 -rotate-[32deg]')} />
            <span aria-hidden className={cn(tape, '-right-6 rotate-[30deg]')} />
            <p className={tag}>A quick note from us</p>
            <p className="leading-relaxed text-muted-foreground">
              We hear from <strong className={strong}>dozens of local businesses each month</strong>, and we love it!
              Supporting the local Austin community is a part of who we are. Since we&apos;re a small, mostly volunteer
              team, we can&apos;t say yes to every individual request. Instead, we&apos;ve put real thought into{' '}
              <strong className={strong}>a few clear ways your business can get involved.</strong>
            </p>
            <p className="font-heading text-lg leading-snug text-berry dark:text-pink">
              xoxo,
              <br />
              the No Girl Walks Alone team ♡
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-5 bg-charcoal pt-10 pb-8 text-cream">
        <p className="eyebrow px-5 text-center text-cream/70">
          Local small businesses &amp; organizations we&apos;ve partnered with
        </p>
        <PartnerPhotos />
      </section>

      <Section id="ways">
        <SectionIntro eyebrow="For local businesses and nonprofits" title="Ways to plug in" />
        <ol className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
          <li className="grid gap-12 rounded-3xl bg-card p-7 ring-1 ring-border md:p-10 lg:grid-cols-[1fr_380px] lg:items-center">
            <div className="flex flex-col items-start gap-5">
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
                  <strong className={strong}>A featured spot on our Austin Local Guide</strong>, the go-to page for
                  women settling into the city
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
            </div>
            <FeatureMocks />
          </li>
          <li className={card}>
            <p className={tag}>Trade services</p>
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

      <Section className="bg-charcoal text-cream">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="eyebrow text-pink">Have a product to share?</p>
            <h2 className="text-5xl leading-[0.98] md:text-6xl">Your hard work, in our community’s hands.</h2>
            <p className="max-w-xl text-lg leading-relaxed text-cream/75">
              If your small business is product-based, here are three ways to share it with the women who walk with us
              every week.
            </p>
          </div>
          <Photo
            src="/photos/local-product.jpg"
            alt="A local beauty brand’s products displayed on a table at a community event"
            sizes="(min-width: 1024px) 40vw, 100vw"
            position="50% 62%"
            className="aspect-square"
          />
        </div>
        <ol className="grid gap-5 leading-relaxed lg:grid-cols-3">
          <li className={cn(productCard, 'border-cream/15 bg-cream/[0.07]')}>
            <span className="grid size-9 place-items-center rounded-full bg-pink font-bold text-charcoal">1</span>
            <p className="eyebrow text-pink">Our favorite way to start</p>
            <h3 className="text-3xl leading-none">Gift our volunteer team</h3>
            <p className="text-cream/80">
              Consider donating your product to our walk leaders and volunteers. They’re with our community every single
              week, so if they love it, word spreads the best way possible: organically, by word of mouth.
            </p>
            <InterestLink option="gift" className={productLink}>
              Offer a gift <ArrowRightIcon aria-hidden className="size-4" />
            </InterestLink>
          </li>
          <li className={cn(productCard, 'border-cream/15 bg-cream/[0.07]')}>
            <span className="grid size-9 place-items-center rounded-full bg-pink font-bold text-charcoal">2</span>
            <p className="eyebrow text-pink">Events</p>
            <h3 className="text-3xl leading-none">Stay in the loop for events</h3>
            <p className="text-cream/80">
              We often hand out goodie bags to every attendee at our community events, and there may be opportunities
              for your product to be part of them.
            </p>
            <InterestLink option="event" className={productLink}>
              Get notified about events <ArrowRightIcon aria-hidden className="size-4" />
            </InterestLink>
          </li>
          <li className={cn(productCard, 'border-pink/45 bg-pink/10')}>
            <span className="grid size-9 place-items-center rounded-full bg-pink font-bold text-charcoal">3</span>
            <p className="eyebrow text-pink">Activations at our walks</p>
            <h3 className="text-3xl leading-none">Brand partnerships</h3>
            <p className="text-cream/80">
              Want to sample, table or host an activation at a walk? Those are handled through our brand partnerships
              program.
            </p>
            <Link href="/brand-partnerships" className={productLink}>
              Explore Brand Partnerships <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </li>
        </ol>
      </Section>

      <Section innerClassName="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-18">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p className={tag}>Here to grow your network?</p>
          <h2 className="text-4xl leading-[1.02] text-foreground md:text-5xl">
            Photographer, realtor, coach or small business owner? <em className="block">Come walk with us!</em>
          </h2>
          <p>
            No Girl Walks Alone exists because <strong className={strong}>real friendships happen naturally</strong>,
            one conversation at a time. It&apos;s one of the best ways in Austin to meet people, and we know some of
            those connections might turn into clients, collaborators or referrals. We love that for you!
          </p>
          <p>
            The best way to share what you do is the same way everyone else connects:{' '}
            <strong className={strong}>show up, walk and get to know people.</strong> The conversations will happen on
            their own.
          </p>
          <div className="mt-2 flex items-start gap-3.5 rounded-2xl border-l-4 border-pink bg-pink/10 px-5 py-4 text-base">
            <span aria-hidden className="text-pink">
              ✦
            </span>
            <p>
              <strong className={strong}>One ask:</strong> to keep our regular weekly walks a welcoming space for
              everyone, please don&apos;t hand out flyers, business cards, promotional materials or event invitations.
              Thank you for helping us keep the walks about connection.
            </p>
          </div>
        </div>
        <div className="relative">
          <Photo
            src="/photos/local-network.jpg"
            alt="Women walking and chatting on the pedestrian bridge"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] rounded-[2rem] shadow-[0_24px_60px_-34px_rgb(43_37_32/0.6)]"
          />
          <span className={cn(chip, 'text-lg')}>Just walk, talk &amp; connect ♡</span>
        </div>
      </Section>

      <Section id="inquiry" className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionIntro eyebrow="Get in touch" title="Tell us about your business">
            <p>Pick the option that fits and share as many details as you can.</p>
          </SectionIntro>
          <div className="relative hidden max-w-[30rem] lg:block">
            <Photo
              src="/photos/local-form.jpg"
              alt="Two women smiling together at a No Girl Walks Alone community event"
              sizes="30rem"
              position="50% 35%"
              className="aspect-[4/5] shadow-[0_24px_60px_-34px_rgb(43_37_32/0.6)]"
            />
            <span className={chip}>We can’t wait to hear from you ♡</span>
          </div>
        </div>
        <LocalInquiryForm />
      </Section>
    </>
  );
}
