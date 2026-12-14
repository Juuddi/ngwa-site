import { ArrowUpRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui/button';
import { isHidden, navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteLinks } from '@/lib/site';
import { getUpcomingWalks } from '@/lib/upcoming-walks';
import { announcement, sweatpalsUrl } from '@/lib/walks';

const page = navEntry('/upcoming-walks');

export const metadata: Metadata = navMetadata(page);

// The link-in-bio page. Dates come from Sweatpals (lib/upcoming-walks.ts), so there is nothing to update each week.
export default async function UpcomingWalksPage() {
  if (isHidden(page)) notFound();

  const upcomingWalks = await getUpcomingWalks();

  return (
    <>
      <PageHero
        eyebrow="Upcoming walks 👟 🩷"
        title={page.title}
        image={{ src: '/photos/hero-upcoming.jpg', position: 'center 60%' }}
      >
        <p className="max-w-xl text-lg text-cream/75">
          We ask that everyone please RSVP so we can plan accordingly and create the best experience possible!
        </p>
      </PageHero>

      <section className="on-pink bg-pink text-charcoal">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-5 px-5 py-16 md:py-24">
          <div className="flex flex-col gap-3 rounded-3xl bg-charcoal p-6 text-cream">
            <p className="eyebrow">Announcement 📣</p>
            <p className="font-heading text-2xl leading-snug">{announcement(upcomingWalks[0]?.date)}</p>
          </div>

          <ul className="flex flex-col gap-3">
            {upcomingWalks.map(walk => (
              <li key={walk.rsvp}>
                <a
                  href={walk.rsvp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-3xl bg-cream p-5 pl-6 transition-transform duration-300 hover:-translate-y-0.5 hover:-rotate-[0.5deg]"
                >
                  <span className="flex flex-col gap-1">
                    <span className="eyebrow text-berry">
                      {walk.label} · {walk.time}
                    </span>
                    <time dateTime={walk.iso} className="font-heading text-2xl whitespace-nowrap sm:text-3xl">
                      {walk.date}
                    </time>
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-pink px-5 py-2.5 font-semibold transition-colors group-hover:bg-berry group-hover:text-white">
                    RSVP <ArrowUpRightIcon className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <Button
            size="xl"
            variant="onPink"
            className="w-full"
            render={<a href={sweatpalsUrl} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
          >
            All walks on Sweatpals <ArrowUpRightIcon />
          </Button>
          <Button
            size="xl"
            variant="outline"
            className="w-full border-charcoal bg-transparent"
            render={<Link href="/walk-with-us" />}
            nativeButton={false}
          >
            Where we meet & FAQ
          </Button>

          <ul className="flex justify-center gap-6 pt-6 font-mono text-sm tracking-widest uppercase">
            {siteLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${siteEmail}`} className="underline-offset-4 hover:underline">
                Email
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
