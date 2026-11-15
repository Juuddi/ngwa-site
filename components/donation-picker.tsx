'use client';

import { ArrowUpRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Hands off to the existing WordPress.com (Stripe) checkout plans so donations keep working while the site
// moves. The checkout collects the amount; the presets mirror the WordPress Donations block. Swap the hrefs
// for Stripe Checkout or Givebutter links when NGWA moves payments.
const checkout = (plan: number) =>
  `https://subscribe.wordpress.com/memberships/?blog=222743744&plan=${plan}&lang=en_US&pid=199&redirect=https%3A%2F%2Fnogirlwalksalone.com%2Fdonate`;

const options = {
  once: { tab: 'One-time', cta: 'Donate', presets: [10, 25, 50], plan: 979 },
  monthly: { tab: 'Monthly', cta: 'Donate monthly', presets: [10, 25, 100], plan: 980 },
  yearly: { tab: 'Yearly', cta: 'Donate yearly', presets: [25, 50, 100], plan: 981 },
} as const;

type Frequency = keyof typeof options;

export function DonationPicker() {
  const [frequency, setFrequency] = useState<Frequency>('monthly');
  const current = options[frequency];

  return (
    <div className="flex flex-col gap-8 rounded-[2rem] bg-cream p-7 text-charcoal shadow-[0_24px_60px_-30px_rgb(43_37_32/0.5)] md:p-10">
      <div role="tablist" aria-label="Donation frequency" className="grid grid-cols-3 rounded-full bg-charcoal/8 p-1.5">
        {(Object.keys(options) as Frequency[]).map(key => (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={frequency === key}
            onClick={() => setFrequency(key)}
            className={cn(
              'rounded-full py-2.5 text-sm font-semibold transition-colors',
              frequency === key ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/10'
            )}
          >
            {options[key].tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <p className="eyebrow">Popular amounts</p>
        <ul className="grid grid-cols-3 gap-3">
          {current.presets.map(amount => (
            <li
              key={amount}
              className="rounded-2xl border-2 border-charcoal/15 py-4 text-center font-heading text-3xl md:text-4xl"
            >
              ${amount}
            </li>
          ))}
        </ul>
        <p className="text-sm text-charcoal/70">
          Choose any amount at secure checkout. Your contribution is greatly appreciated.
        </p>
      </div>

      <Button
        size="xl"
        className="w-full"
        render={<a href={checkout(current.plan)} target="_blank" rel="noopener noreferrer" />}
        nativeButton={false}
      >
        {current.cta} <ArrowUpRightIcon />
      </Button>
    </div>
  );
}
