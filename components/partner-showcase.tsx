import { PlusIcon } from 'lucide-react';
import Image from 'next/image';
import { Photo } from '@/components/photo';
import { cn } from '@/lib/utils';

export type Showcase = {
  id: string;
  name: string;
  // The brand's logo, on a transparent background.
  logo: string;
  // What we did, in a few words. The logo already says who it was with.
  headline: string;
  // Two or three quick facts under the headline, to give a reason to open the row.
  highlights: readonly string[];
  // A photo from the partnership.
  photo: { src: string; position?: string };
  content: React.ReactNode;
};

// Past partnerships grouped by the four ways to partner, so each group shows what that option looks like in practice.
export type ShowcaseGroup = { title: string; level: number; items: readonly Showcase[] };

// How involved a partnership is, as four short bars. Shared with the "Ways to partner" cards.
export function Scale({ level }: { level: number }) {
  return (
    <span aria-hidden className="flex gap-1">
      {[1, 2, 3, 4].map(step => (
        <span key={step} className={cn('h-1.5 w-5 rounded-full', step <= level ? 'bg-pink' : 'bg-border')} />
      ))}
    </span>
  );
}

// One partnership. Closed, it reads like a card: photo, whose it was, what we did, then the cue to open it. The photo
// steps aside once the row is open, since the story has its own.
function Row({ item }: { item: Showcase }) {
  return (
    <details
      id={item.id}
      className="group scroll-mt-24 overflow-hidden rounded-3xl bg-card ring-1 ring-border transition-shadow open:ring-2 open:ring-pink hover:shadow-[0_24px_50px_-30px_rgb(43_37_32/0.45)]"
    >
      <summary className="flex cursor-pointer list-none flex-col rounded-3xl -outline-offset-4 transition-colors hover:bg-pink/10 md:flex-row [&::-webkit-details-marker]:hidden">
        <Photo
          src={item.photo.src}
          alt=""
          sizes="(min-width: 1024px) 20rem, (min-width: 768px) 15rem, 100vw"
          position={item.photo.position}
          className="aspect-[2/1] shrink-0 rounded-none group-open:hidden md:aspect-auto md:min-h-52 md:w-60 lg:w-80"
        />
        <span className="grid flex-1 grid-cols-[1fr_auto] content-center items-center gap-x-6 gap-y-4 p-5 md:px-8 md:py-7">
          <span className="relative block h-10 w-36 dark:rounded-xl dark:bg-white">
            <Image
              src={item.logo}
              alt={item.name}
              fill
              sizes="9rem"
              className="object-contain object-left dark:object-center dark:p-2"
            />
          </span>
          <span className="col-span-2 flex flex-col gap-2 md:col-span-1 md:col-start-1">
            <span className="font-heading text-2xl leading-tight text-balance lg:text-3xl">{item.headline}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">
              {item.highlights.map((fact, i) => (
                <span key={fact}>
                  <span className="whitespace-nowrap">
                    {fact}
                    {i < item.highlights.length - 1 && (
                      <span aria-hidden className="px-2 text-pink">
                        &bull;
                      </span>
                    )}
                  </span>{' '}
                </span>
              ))}
            </span>
          </span>
          <span className="col-start-2 row-start-1 flex items-center gap-3 text-sm font-semibold whitespace-nowrap md:row-end-3">
            <span className="group-open:hidden md:max-lg:sr-only">See the story</span>
            <span className="hidden group-open:inline md:max-lg:sr-only">Close</span>
            <span className="flex size-10 items-center justify-center rounded-full bg-pink text-charcoal">
              <PlusIcon className="size-5 transition-transform duration-300 group-open:rotate-45" />
            </span>
          </span>
        </span>
      </summary>
      <div className="flex flex-col gap-12 border-t border-border px-5 pt-8 pb-8 md:px-8 md:pb-10">{item.content}</div>
    </details>
  );
}

// Each group is headed by its way to partner; every brand is a row that opens its case study in place. All start
// closed. Native <details>, like the FAQ, so it works without JS and every case study stays in the HTML.
export function PartnerShowcase({ groups }: { groups: readonly ShowcaseGroup[] }) {
  return (
    <div className="flex flex-col gap-12">
      {groups.map(group => (
        <section key={group.title} aria-label={group.title} className="flex flex-col gap-4">
          <header className="flex items-center gap-4">
            <Scale level={group.level} />
            <h3 className="eyebrow text-berry dark:text-pink">{group.title}</h3>
          </header>
          {group.items.map(item => (
            <Row key={item.id} item={item} />
          ))}
        </section>
      ))}
    </div>
  );
}
