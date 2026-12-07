import { PlusIcon } from 'lucide-react';
import Image from 'next/image';
import { Photo } from '@/components/photo';
import { cn } from '@/lib/utils';

export type Showcase = {
  id: string;
  name: string;
  // The brand's logo, shown on a white tile. Without one, the brand name is shown in type until a file is added.
  logo?: string;
  // What we did, in a few words. The logo already says who it was with.
  headline: string;
  // Two or three quick facts under the headline, to give a reason to open the row.
  highlights: readonly string[];
  // A photo from the partnership.
  photo?: { src: string; position?: string };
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

function Row({ item }: { item: Showcase }) {
  return (
    <details
      id={item.id}
      className="group scroll-mt-24 rounded-3xl bg-card ring-1 ring-border transition-shadow open:ring-2 open:ring-pink hover:shadow-[0_24px_50px_-30px_rgb(43_37_32/0.45)]"
    >
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-4 rounded-3xl p-2.5 pr-5 transition-colors hover:bg-pink/10 md:grid-cols-[11rem_1fr_15rem_auto] md:gap-7 md:pr-8 [&::-webkit-details-marker]:hidden">
        <span className="relative flex aspect-[16/10] w-32 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 md:w-44">
          {item.logo ? (
            <Image src={item.logo} alt={item.name} fill sizes="11rem" className="object-contain p-3 md:p-5" />
          ) : (
            <span className="px-2 text-center font-heading text-lg leading-none text-charcoal md:text-3xl">
              {item.name}
            </span>
          )}
        </span>
        <span className="col-span-2 flex flex-col gap-2 px-2.5 pb-3 md:col-span-1 md:p-0">
          <span className="font-heading text-xl leading-tight md:text-3xl">{item.headline}</span>
          <span className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {item.highlights.map((fact, i) => (
              <span key={fact} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="size-1 rounded-full bg-pink" />}
                {fact}
              </span>
            ))}
          </span>
        </span>
        {item.photo ? (
          <Photo
            src={item.photo.src}
            alt=""
            sizes="15rem"
            position={item.photo.position}
            className="hidden aspect-[16/10] rounded-2xl md:block"
          />
        ) : (
          <span className="hidden md:block" />
        )}
        <span className="col-start-2 row-start-1 flex items-center gap-2 text-sm font-semibold md:col-start-4">
          <span className="hidden lg:inline group-open:lg:hidden">See the story</span>
          <span className="hidden group-open:lg:inline">Close</span>
          <PlusIcon className="size-6 shrink-0 text-pink transition-transform duration-300 group-open:rotate-45" />
        </span>
      </summary>
      <div className="flex flex-col gap-12 px-5 pt-8 pb-8 md:px-8 md:pb-10">{item.content}</div>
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
