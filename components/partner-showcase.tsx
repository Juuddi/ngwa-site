import { PlusIcon } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export type Showcase = {
  id: string;
  name: string;
  tag: string;
  // Row thumbnail. A logo is shown whole on a light tile; a photo fills it.
  thumb: { src: string; logo?: boolean };
  content: React.ReactNode;
};

// Past partnerships as an accordion: every brand is a row, and each opens its case study in place. The first starts
// open. Native <details>, like the FAQ, so it works without JS and every case study stays in the HTML.
export function PartnerShowcase({ items }: { items: readonly Showcase[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => (
        <details
          key={item.id}
          id={item.id}
          open={i === 0}
          className="group scroll-mt-24 rounded-3xl bg-card ring-1 ring-border open:ring-2 open:ring-pink"
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 rounded-3xl p-2.5 pr-5 transition-colors hover:bg-pink/10 md:gap-6 md:pr-8 [&::-webkit-details-marker]:hidden">
            <span
              className={cn(
                'relative block aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-2xl md:w-44',
                item.thumb.logo ? 'bg-cream' : 'bg-clay'
              )}
            >
              <Image
                src={item.thumb.src}
                alt=""
                fill
                sizes="11rem"
                className={item.thumb.logo ? 'object-contain p-3 md:p-5' : 'object-cover'}
              />
            </span>
            <span className="flex flex-col gap-1">
              <span className="eyebrow text-[0.65rem] text-berry dark:text-pink">{item.tag}</span>
              <span className="font-heading text-xl leading-tight md:text-3xl">{item.name}</span>
            </span>
            <PlusIcon className="ml-auto size-6 shrink-0 text-pink transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="flex flex-col gap-12 px-5 pt-8 pb-8 md:px-8 md:pb-10">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
