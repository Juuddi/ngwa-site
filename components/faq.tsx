import { PlusIcon } from 'lucide-react';
import type { FaqItem } from '@/lib/walks';

// Native <details>, so it works without JS and is searchable with find-in-page.
export function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="flex flex-col border-t border-border">
      {items.map(item => (
        <details key={item.q} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-xl transition-colors hover:text-berry md:text-2xl dark:hover:text-pink [&::-webkit-details-marker]:hidden">
            {item.q}
            <PlusIcon className="size-6 shrink-0 text-pink transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="flex max-w-2xl flex-col gap-3 pb-7 text-lg leading-relaxed text-muted-foreground">
            {item.a.map(p => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
