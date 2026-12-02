'use client';

import { ArrowRightIcon } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export type Showcase = {
  id: string;
  name: string;
  tag: string;
  // Tab thumbnail. A logo is shown whole on a light tile; a photo fills it.
  thumb: { src: string; logo?: boolean };
  content: React.ReactNode;
};

// Past partnerships as a row of brand tabs over one case study at a time. Each panel ends with a link to the next
// brand, which scrolls back up to the tabs so the new story starts at its top. Every panel stays in the HTML.
export function PartnerShowcase({ items }: { items: readonly Showcase[] }) {
  const [active, setActive] = useState(items[0].id);
  const top = useRef<HTMLDivElement>(null);

  const go = (id: string) => {
    setActive(id);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Tabs value={active} onValueChange={value => go(value as string)} className="gap-10">
      <div ref={top} className="-mx-5 scroll-mt-24 overflow-x-auto px-5 md:mx-0 md:px-0">
        <TabsList
          variant="line"
          aria-label="Past partnerships"
          className="grid w-max grid-flow-col gap-3 py-1 group-data-horizontal/tabs:h-auto md:w-full md:auto-cols-fr"
        >
          {items.map(item => (
            <TabsTrigger
              key={item.id}
              value={item.id}
              className="h-auto w-56 flex-col items-stretch justify-start gap-3 rounded-3xl bg-card p-2.5 pb-4 text-left whitespace-normal ring-1 ring-border after:hidden hover:ring-pink/60 data-active:bg-pink/10 data-active:ring-2 data-active:ring-pink md:w-auto dark:data-active:bg-pink/10"
            >
              <span
                className={cn(
                  'relative block aspect-[16/10] overflow-hidden rounded-2xl',
                  item.thumb.logo ? 'bg-cream' : 'bg-clay'
                )}
              >
                <Image
                  src={item.thumb.src}
                  alt=""
                  fill
                  sizes="14rem"
                  className={item.thumb.logo ? 'object-contain p-6' : 'object-cover'}
                />
              </span>
              <span className="flex flex-col gap-1 px-1.5">
                <span className="eyebrow text-[0.65rem] text-berry dark:text-pink">{item.tag}</span>
                <span className="font-heading text-lg leading-tight text-foreground">{item.name}</span>
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {items.map((item, i) => {
        const next = items[(i + 1) % items.length];
        return (
          <TabsContent key={item.id} value={item.id} keepMounted className="flex flex-col gap-12 text-base">
            {item.content}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <p className="text-sm text-muted-foreground">
                {i + 1} of {items.length}
              </p>
              <Button variant="outline" size="lg" onClick={() => go(next.id)}>
                Next: {next.name}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
