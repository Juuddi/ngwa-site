import { CalendarIcon, CheckIcon, MailIcon, PhoneIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { DonationForm } from '@/components/donation-form';
import { Faq } from '@/components/faq';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { Button } from '@/components/ui/button';
import { campaign, gifts } from '@/lib/donations';
import { navEntry, navMetadata } from '@/lib/nav';
import { founderEmail, fundraisingEmail, siteName } from '@/lib/site';
import { founder } from '@/lib/team';
import { welcomeFormUrl } from '@/lib/walks';

// The landing page for the handwritten mail campaign: the card's QR code and short link point here. Readers are
// Austin households, most 45 or older, who have likely never heard of NGWA. So the copy explains from zero, the
// type runs larger than on the main site, and the page is kept out of search and the sitemap (`noIndex` in lib/nav.ts).

const page = navEntry('/welcome');

export const metadata: Metadata = navMetadata(page);

const ein = '39-3310169';

// Every email on this page goes to the fundraising inbox, except a meeting with Maddie, which goes to her directly.
const mail = (subject: string, to: string = fundraisingEmail) => `mailto:${to}?subject=${encodeURIComponent(subject)}`;

// Maddie's direct line for donor conversations.
const founderPhone = '615-437-1495';

// TBD (client): a calendar booking link for coffee with Maddie. Until it is set, the button emails her instead.
const bookingLink: string | null = null;

const howItWorks = [
  ['Every Wednesday at 6:30 pm', ', every single week since 2022'],
  ['About two miles', ' around Lady Bird Lake in downtown Austin'],
  ['Always free', '. No membership, no sign-up fee, no catch'],
  ['Women of every age', ' and from every walk of life. Most come alone the first time'],
  ['We walk together as a group', ', with volunteer walk leaders at the front and back'],
] as const;

const quotes = [
  {
    quote:
      'I didn’t have any friends when I moved to Austin. One year later, these girls are my best friends, and I even met my roommate through the walks.',
    by: 'Jackie, 25',
  },
  {
    quote:
      'I’m very shy when it comes to making friends. For as long as I’d lived here, I felt very alone. Honestly, now I don’t.',
    by: 'Amy, 28',
  },
];

// Where the 2027 campaign goes, grouped as on the Donate page. No percentage split has been set.
const nextChapter = [
  {
    title: 'Our people.',
    body: 'A paid director, plus stipends for our walk leaders and leadership team, so the walks no longer rest on volunteer hours alone.',
  },
  {
    title: 'Safety.',
    body: 'Headlamps and first-aid kits for every walk, and safety training for the women who lead them.',
  },
  {
    title: 'Operations.',
    body: 'Technology, legal and accounting, and the everyday costs of keeping every walk free.',
  },
  {
    title: 'Growing intentionally.',
    body: 'A strong foundation for our organization first, before we explore scaling.',
  },
];

// The two founding levels from the Donate page, shortened. Both lead to a coffee with Maddie.
const foundingLevels = [
  {
    amount: '$10,000+',
    title: 'Founding Circle',
    body: 'An invite-only group of supporters, with a yearly celebration and roundtable and a first look at new walks and initiatives.',
  },
  {
    amount: '$100,000',
    title: 'Founding Partner',
    body: 'One partner funds our full 2027 campaign and designs a shared initiative with us, as an individual, family, foundation or company.',
  },
];

// The "More than money" PDF of in-kind needs (leadership roles, projects, training, gear, space, introductions).
// Its source is docs/drafts/ways-to-help/ways-to-help.html, printed to PDF from Chrome.
const wishListPdf: string | null = '/ways-to-help.pdf';

// The one-page advisory board guide (the five seats we're filling). Source: docs/drafts/advisory-board/advisory-board.html.
const advisoryPdf = '/advisory-board.pdf';

const moreWays = [
  {
    eyebrow: 'Share your experience',
    title: 'Join our advisory board',
    body: 'Have you spent years in nonprofits, business, health or community work? We’re forming an advisory board of people who can help us grow well.',
    cta: 'Learn more',
    href: advisoryPdf,
  },
  {
    eyebrow: 'Lead with us',
    title: 'Volunteer on our leadership team',
    body: 'Know someone, maybe yourself, who would love to help run a growing nonprofit? Positions open in 2027, about 10 hours a week.',
    cta: 'Submit your interest',
    href: welcomeFormUrl,
  },
  {
    eyebrow: 'Give what you have',
    title: 'Skills, gear and space',
    body: 'From a spare camera or laptop to pro bono design, accounting or a meeting room, our ways-to-help guide has plenty of ways to help that aren’t money.',
    cta: wishListPdf ? 'See all the ways to help' : 'Ask for our wish list',
    href: wishListPdf ?? mail('Your wish list'),
  },
];

const faq = [
  {
    q: 'Is my gift tax-deductible?',
    a: [
      `Yes. ${siteName} is a registered 501(c)(3) nonprofit (EIN ${ein}). Your gift is tax-deductible to the extent allowed by law.`,
    ],
  },
  {
    q: 'Where does the money go?',
    a: [
      'Into what it takes to keep our walks free and safe: safety initiatives, gear and technology for our team, plus the legal and accounting support every nonprofit needs. In 2027, it also funds our first paid team roles.',
    ],
  },
  {
    q: 'Who runs No Girl Walks Alone?',
    a: [
      'I started it in 2022 and still lead it today, alongside our board and a team of volunteers who lead the walks every week.',
    ],
  },
  {
    q: 'Can I come and see a walk?',
    a: ['We’d love that. Email us and we’ll find a Wednesday that works for you.'],
  },
];

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function WelcomePage() {
  return (
    <div className="text-lg">
      <PageHero
        eyebrow="No Girl Walks Alone · Austin, Texas"
        title={`${page.title}.`}
        tone={page.heroTone}
        aside={
          <Photo
            src="/photos/about-founder-group.jpg"
            alt="Hundreds of women walking across the bridge over Lady Bird Lake, with the Austin skyline behind them"
            sizes="(min-width: 1024px) 40vw, 100vw"
            position="50% 75%"
            priority
            className="aspect-[4/5] w-full shadow-xl lg:max-w-md lg:justify-self-end"
          />
        }
      >
        <p className="flex max-w-xl items-center gap-3 rounded-2xl bg-card/70 px-4 py-3 text-base leading-snug text-charcoal ring-1 ring-border">
          <span aria-hidden className="shrink-0 text-3xl leading-none">
            💌
          </span>
          <span>Thank you for taking a moment to learn about what we do.</span>
        </p>
        <p className="max-w-xl text-2xl leading-snug text-charcoal md:text-3xl">
          {siteName} hosts free weekly walks in Austin, a safe and approachable way for women to get outside and connect
          through movement.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="xl" render={<a href="#how" />} nativeButton={false}>
            See how it works
          </Button>
          <Button size="xl" variant="outline" render={<a href="#give" />} nativeButton={false}>
            Give online
          </Button>
        </div>
      </PageHero>

      <Section id="how" innerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-2 gap-3">
          <Photo
            src="/photos/donate-give.jpg"
            alt="A smiling walker in glasses chatting with women before a walk"
            position="50% 35%"
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="aspect-[4/5]"
          />
          <Photo
            src="/photos/donate-walkers.jpg"
            alt="A group of walkers smiling on the trail"
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="aspect-[4/5] translate-y-8"
          />
        </div>
        <div className="flex flex-col gap-8">
          <SectionIntro eyebrow="How it works" title="It happens every Wednesday." />
          <ul className="flex flex-col gap-4 text-xl">
            {howItWorks.map(([lead, rest]) => (
              <li key={lead} className="flex gap-3">
                <CheckIcon aria-hidden className="mt-1.5 size-5 shrink-0 text-berry dark:text-pink" />
                <span>
                  <strong>{lead}</strong>
                  {rest}
                </span>
              </li>
            ))}
          </ul>
          <ul className="grid gap-3 sm:grid-cols-2">
            {quotes.map(q => (
              <li key={q.by}>
                <figure className="flex h-full flex-col justify-between gap-4 rounded-3xl bg-muted p-6">
                  <blockquote className="leading-relaxed italic">&ldquo;{q.quote}&rdquo;</blockquote>
                  <figcaption className="eyebrow text-muted-foreground">{q.by}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section className="bg-muted">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-14 md:grid-cols-[auto_1fr] md:gap-14 md:px-8 lg:py-16">
          <p className="font-heading text-8xl leading-none text-berry md:text-9xl dark:text-pink">1 in 2</p>
          <div className="flex flex-col gap-3">
            <p className="eyebrow text-berry dark:text-pink">Why it matters</p>
            <p className="font-heading text-3xl leading-tight md:text-4xl">
              U.S. adults report experiencing loneliness.
            </p>
            <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground">
              We&apos;re answering with something simple: a weekly walk, and a place to belong. What started as one walk
              is now an Austin 501(c)(3) nonprofit, run entirely by volunteers.
            </p>
            <p className="text-base text-muted-foreground">
              U.S. Surgeon General&apos;s Advisory on Loneliness and Isolation, 2023
            </p>
          </div>
        </div>
      </section>

      <Section className="bg-charcoal text-cream" innerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <p className="eyebrow text-pink">Where we&apos;re going</p>
          <h2 className="text-5xl leading-[0.98] md:text-6xl">
            Four years in. <span className="text-pink">Now we build to last.</span>
          </h2>
          <p className="leading-relaxed text-cream/80">
            In 2027, we&apos;re raising <strong className="text-cream">{usd(campaign.goal)}</strong> to turn a movement
            built by volunteers into an organization built to last. Here&apos;s where it goes.
          </p>
          <ul className="flex flex-col gap-3">
            {nextChapter.map(item => (
              <li key={item.title} className="flex gap-3 text-cream/90">
                <CheckIcon aria-hidden className="mt-1.5 size-5 shrink-0 text-pink" />
                <span>
                  <strong className="text-cream">{item.title}</strong> {item.body}
                </span>
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-cream/80">
            Every founding supporter receives a year-end report showing exactly how their gift was used.
          </p>
        </div>
        <Photo
          src="/photos/donate-free-to-walk.jpg"
          alt="Hundreds of women waving in a park under the Austin skyline"
          sizes="(min-width: 1024px) 45vw, 100vw"
          position="50% 70%"
          className="aspect-[4/3] w-full"
        />
      </Section>

      <Section id="support">
        {/* The year-end line is for the December 2026 mailing. Remove it after December 31. */}
        <SectionIntro eyebrow="The Next Mile · Our 2027 campaign" title="Support our 2027 campaign.">
          <p>Every gift keeps our walks free. Gifts made by December 31 count toward your 2026 taxes.</p>
        </SectionIntro>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div id="give" className="flex min-w-0 scroll-mt-24 flex-col gap-4">
            <DonationForm gifts={gifts} />
            <p className="text-base text-muted-foreground">
              {siteName} is a registered 501(c)(3) nonprofit. EIN: {ein}. Your gift is tax-deductible to the extent
              allowed by law.
            </p>
            <p className="text-base text-muted-foreground">
              You can also give through company matching, stock or a donor-advised fund, or in someone&apos;s honor.{' '}
              <a href={mail('Other ways to give')} className="font-medium text-foreground underline">
                Email us
              </a>{' '}
              and we&apos;ll make it easy.
            </p>
          </div>
          <div
            id="founding"
            className="flex min-w-0 scroll-mt-24 flex-col gap-6 rounded-3xl bg-charcoal p-7 text-cream md:p-10 lg:self-start"
          >
            <p className="eyebrow text-pink">Thinking about a larger gift?</p>
            <h3 className="text-4xl md:text-5xl">Let&apos;s talk over coffee.</h3>
            <p className="leading-relaxed text-cream/80">
              Our founding supporters are helping turn {siteName} into an organization built to last. I&apos;d love to
              buy you a coffee, tell you where we&apos;re headed and hear what matters to you.
            </p>
            <ul className="flex flex-col gap-5 border-t border-cream/15 pt-6">
              {foundingLevels.map(level => (
                <li key={level.title} className="flex flex-col gap-1">
                  <p className="text-2xl font-medium text-pink md:text-3xl">{level.amount}</p>
                  <h4 className="text-2xl">{level.title}</h4>
                  <p className="leading-relaxed text-cream/75">{level.body}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button
                size="xl"
                variant="onDark"
                className="h-auto min-h-12 py-3 text-center whitespace-normal"
                render={<a href={bookingLink ?? mail('Coffee with Maddie', founderEmail)} />}
                nativeButton={false}
              >
                {bookingLink ? <CalendarIcon data-icon="inline-start" /> : <MailIcon data-icon="inline-start" />}
                {bookingLink ? 'Book a time with Maddie' : 'Email Maddie'}
              </Button>
              <Button
                size="xl"
                variant="onDark"
                className="h-auto min-h-12 py-3 text-center whitespace-normal"
                render={<a href={`tel:${founderPhone.replaceAll('-', '')}`} />}
                nativeButton={false}
              >
                <PhoneIcon data-icon="inline-start" />
                Call or text {founderPhone}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-muted" innerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Photo
          src="/photos/donate-founder.jpg"
          alt={`${founder.name} on a walk along the trail`}
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="aspect-[4/5] w-full max-w-sm"
        />
        <div className="flex flex-col gap-5">
          <p className="eyebrow text-berry dark:text-pink">Why I started it</p>
          <h2 className="text-4xl leading-tight md:text-5xl">
            &ldquo;What if making friends could be as simple as going on a walk?&rdquo;
          </h2>
          <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              After studying public health at Indiana University and earning my master’s at the University of
              Mississippi, I accepted a fully remote job at a startup and packed my bags for Austin in 2022. I was
              excited to open a new chapter in a city full of possibilities. What I couldn’t find was an easy,
              accessible way to meet people. So I created one.
            </p>
            <p>
              Teaching group fitness and yoga had already given me a background in public speaking, and I was looking
              for a creative outlet outside my day job. I invited women to join me for a walk and hoped someone would
              show up. Four years later, more than 10,000 women have walked with us.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-heading text-2xl">Thank you for being here. I hope we get to meet.</p>
            <p className="text-muted-foreground">
              {founder.name}, {founder.role}
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro eyebrow="More ways to help" title="Not every gift is a check.">
          <p>If a donation isn’t the right fit, there are plenty of other ways to be part of what we’re building.</p>
        </SectionIntro>
        <ul className="grid gap-5 md:grid-cols-3">
          {moreWays.map(way => (
            <li key={way.title} className="flex flex-col gap-4 rounded-3xl bg-card p-7 ring-1 ring-border">
              <p className="eyebrow text-berry dark:text-pink">{way.eyebrow}</p>
              <h3 className="text-3xl">{way.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{way.body}</p>
              <div className="mt-auto pt-2">
                <Button size="xl" variant="outline" render={<a href={way.href} />} nativeButton={false}>
                  {way.cta}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-muted" innerClassName="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionIntro eyebrow="The basics" title="Good questions.">
          <p>
            Anything else? Email us at{' '}
            <a href={mail('A question about No Girl Walks Alone')} className="font-medium text-foreground underline">
              {fundraisingEmail}
            </a>
            .
          </p>
        </SectionIntro>
        <Faq items={faq} />
      </Section>
    </div>
  );
}
