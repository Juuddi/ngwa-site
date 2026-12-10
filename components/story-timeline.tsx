import { BookmarkIcon, HeartIcon, MessageCircleIcon, SendIcon } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export type Milestone = {
  year: string;
  title: string;
  body: string;
  photo: { src: string; alt: string };
  // Shown as the Instagram post it came from, with its caption and date.
  post?: { lead: string; caption: string; date: string };
  // A landscape card in a wider column, for photos that need the room (the Instagram post, the polaroid spread).
  wide?: boolean;
};

// Polaroid tilts, one per milestone in order.
const tilts = ['-2deg', '1.5deg', '-1deg', '2deg', '-1.5deg'];

function Polaroid({ milestone, tilt }: { milestone: Milestone; tilt: string }) {
  const { photo, post } = milestone;
  return (
    <figure
      style={{ rotate: tilt }}
      className="flex w-full flex-col gap-2 rounded-2xl bg-white p-2.5 text-charcoal shadow-[0_20px_40px_-24px_rgb(43_37_32/0.55)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-xl bg-clay',
          post ? 'aspect-[4/3]' : milestone.wide ? 'aspect-[5/4]' : 'aspect-[4/5]'
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      {post ? (
        <figcaption className="flex flex-col gap-1.5 px-1 pb-1 text-xs leading-snug">
          <span aria-hidden className="flex items-center gap-3 [&>svg]:size-4">
            <HeartIcon />
            <MessageCircleIcon />
            <SendIcon />
            <BookmarkIcon className="ml-auto" />
          </span>
          <span className="line-clamp-4">
            <strong className="font-semibold">{post.lead}</strong> {post.caption}
          </span>
          <span className="text-[0.65rem] tracking-wide text-charcoal/50 uppercase">{post.date}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

// The story so far: polaroids on a staggered row, joined by a dotted walking path through each year's marker. Below
// `lg` it is a simple stack.
export function StoryTimeline({ milestones }: { milestones: readonly Milestone[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.35fr_1fr] sm:max-lg:[&>li:last-child:nth-child(odd)]:col-span-full sm:max-lg:[&>li:last-child:nth-child(odd)]:mx-auto sm:max-lg:[&>li:last-child:nth-child(odd)]:w-1/2">
      {milestones.map((m, i) => {
        const low = i % 2 === 1;
        const next = i < milestones.length - 1;
        return (
          <li key={m.year} className={cn('flex flex-col', low && 'lg:pt-24')}>
            {/* Cards sit on the bottom of a fixed-height slot so the year markers line up across the row. */}
            <div className="flex w-full max-w-72 items-end px-2 sm:max-w-none lg:h-[19rem]">
              <Polaroid milestone={m} tilt={tilts[i % tilts.length]} />
            </div>
            {/* Year marker. The path runs from this marker's centre to the next one, a column over and 6rem up or down. */}
            <div className="relative mt-8 h-4 text-pink">
              <span className="absolute left-4 size-4 rounded-full bg-pink ring-4 ring-pink/25" />
              {next ? (
                <svg
                  aria-hidden
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className={cn(
                    'absolute left-6 hidden h-24 w-[calc(100%+2rem)] overflow-visible lg:block',
                    low ? 'bottom-2' : 'top-2'
                  )}
                >
                  <path
                    d={low ? 'M0 100 C 50 100, 50 0, 100 0' : 'M0 0 C 50 0, 50 100, 100 100'}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="0 9"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              ) : null}
            </div>
            <div className="mt-5 flex flex-col gap-1.5">
              <p className="font-heading text-4xl text-berry dark:text-pink">{m.year}</p>
              <h3 className="font-sans text-lg font-semibold">{m.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{m.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
