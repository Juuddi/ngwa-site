import type { Metadata } from 'next';
import Link from 'next/link';
import { DonationPicker } from '@/components/donation-picker';
import { Faq } from '@/components/faq';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { Section, SectionIntro } from '@/components/section';
import { navEntry, navMetadata } from '@/lib/nav';
import type { FaqItem } from '@/lib/walks';

const page = navEntry('/donate');

export const metadata: Metadata = navMetadata(page);

const impact = [
  {
    title: 'Keeping walks safe',
    body: 'Insurance, permits, signage, and the logistics that make every walk feel effortless.',
  },
  {
    title: 'Supporting our leaders',
    body: 'Software and tools our volunteer leaders use to coordinate weekly walks across Austin.',
  },
  {
    title: 'Growing the movement',
    body: 'Paid roles over time and new free programs focused on connection, safety, and mental health.',
  },
];

const donateFaq: readonly FaqItem[] = [
  {
    q: 'Why does No Girl Walks Alone need donations if the walks are free?',
    a: [
      'Even though our walks don’t cost participants anything, they take time, coordination, and resources to host safely. Your support helps remove financial barriers so we can continue offering this experience to anyone who needs it.',
    ],
  },
  {
    q: 'Is my donation tax-deductible?',
    a: [
      'Yes! No Girl Walks Alone is a non-profit, tax-exempt charitable organization under Section 501(c)(3) of the Internal Revenue Code.',
    ],
  },
  {
    q: 'Can I set up a recurring donation?',
    a: [
      'Yes — monthly giving helps us plan ahead and sustain our mission year-round, ensuring walks remain free and consistent for the community.',
    ],
  },
  {
    q: 'How else can I support if I can’t give financially?',
    a: [
      'Show up, share our story, or volunteer with us. Every act of support helps keep the spirit of No Girl Walks Alone alive.',
    ],
  },
];

const link = 'underline decoration-2 underline-offset-4';

export default function DonatePage() {
  return (
    <>
      <PageHero eyebrow="Help us keep walking" title={page.title} image={{ src: '/photos/hero-donate.jpg' }} />

      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div className="flex flex-col gap-6">
            <h2 className="text-6xl leading-[0.95] md:text-8xl">Make a gift.</h2>
            <p className="max-w-md text-xl leading-relaxed">
              Every gift keeps our walks free for every woman who needs them.
            </p>
            <p className="max-w-md">
              Can&apos;t give right now?{' '}
              <Link href="/volunteer" className={link}>
                Volunteer with us
              </Link>{' '}
              or share our story with a friend — every act of support helps keep this community going.
            </p>
          </div>
          <DonationPicker />
        </div>
      </section>

      <Section innerClassName="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <SectionIntro
          eyebrow="Help keep our walks free for every woman"
          title={
            <>
              Your support keeps <em>women walking</em> together.
            </>
          }
        >
          <p>
            For the past four years, No Girl Walks Alone has been powered by passion… built from countless volunteer
            hours, late-night planning, and a shared belief that movement and connection should be accessible to
            everyone. As our community has grown, so has the responsibility of keeping it alive – both in time and in
            cost.
          </p>
          <p>
            Becoming a 501(c)(3) nonprofit was a natural next step. A way to create a sustainable foundation that
            protects what makes this community special while keeping our walks free for every woman who needs them. Your
            support helps us continue showing up, week after week, in the same spirit that started it all.
          </p>
        </SectionIntro>
        <Photo
          src="/photos/donate-walkers.jpg"
          alt="Three walkers laughing on the trail"
          className="aspect-[4/5] w-full"
        />
      </Section>

      <Section className="bg-charcoal text-cream">
        <div className="flex max-w-3xl flex-col gap-5">
          <p className="eyebrow text-pink">Impact</p>
          <h2 className="text-5xl leading-[0.98] md:text-6xl">
            What your <em>donation</em> makes possible.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {impact.map((item, i) => (
            <div key={item.title} className="flex flex-col gap-4 rounded-3xl bg-cream/10 p-8">
              <span className="font-heading text-6xl text-pink">0{i + 1}</span>
              <h3 className="text-3xl">{item.title}</h3>
              <p className="leading-relaxed text-cream/75">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" innerClassName="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionIntro eyebrow="FAQ" title="Donation FAQ" />
        <Faq items={donateFaq} />
      </Section>
    </>
  );
}
