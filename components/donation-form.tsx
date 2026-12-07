'use client';

import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { useState } from 'react';
import { createDonationSession } from '@/app/donate/actions';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel, FieldTitle } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

// Until the Stripe keys are set, the button hands off to the WordPress.com checkout the old site used, so
// donations keep working. That checkout collects the amount itself.
const legacyCheckout = (monthly: boolean) =>
  `https://subscribe.wordpress.com/memberships/?blog=222743744&plan=${monthly ? 980 : 979}&lang=en_US&pid=199&redirect=https%3A%2F%2Fnogirlwalksalone.com%2Fdonate`;

const FEE_RATE = 0.03;

export type Gift = { amount: number; impact: string };

const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }).replace(/\.00$/, '');

// Donation form (brief section 10): amount tiles with what each gift does, a custom amount, one-time / monthly,
// cover-the-fees, then Stripe's embedded checkout takes the card or wallet payment in place, without leaving the page.
export function DonationForm({ gifts }: { gifts: Gift[] }) {
  const [monthly, setMonthly] = useState(false);
  const [amount, setAmount] = useState('100');
  const [coverFees, setCoverFees] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  const dollars = Number(amount);
  const total = dollars * (coverFees ? 1 + FEE_RATE : 1);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setPending(true);
    const result = await createDonationSession({ amount: dollars, monthly, coverFees });
    setPending(false);
    if (result.clientSecret) setClientSecret(result.clientSecret);
    else setError(result.error ?? 'Something went wrong. Please try again.');
  }

  const card = 'rounded-[2rem] bg-cream p-7 text-charcoal shadow-[0_24px_60px_-30px_rgb(43_37_32/0.5)] md:p-10';

  if (clientSecret) {
    return (
      <div className={cn(card, 'flex flex-col items-start gap-2 p-3 md:p-4')}>
        <Button variant="ghost" onClick={() => setClientSecret('')}>
          <ArrowLeftIcon data-icon="inline-start" />
          Change amount
        </Button>
        <div className="w-full overflow-hidden rounded-3xl">
          <EmbeddedCheckoutProvider key={clientSecret} stripe={stripePromise} options={{ clientSecret }}>
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={card}>
      <FieldGroup>
        <div className="flex flex-col gap-1">
          <p className="eyebrow text-berry">Gift amounts</p>
          <h2 className="text-4xl leading-none md:text-5xl">Choose your impact</h2>
        </div>
        <ToggleGroup
          aria-label="Donation frequency"
          value={[monthly ? 'monthly' : 'once']}
          onValueChange={value => value[0] && setMonthly(value[0] === 'monthly')}
          spacing={0}
          className="grid w-full grid-cols-2 rounded-full bg-charcoal/8 p-1.5"
        >
          <ToggleGroupItem value="once" className="rounded-full! aria-pressed:bg-charcoal aria-pressed:text-cream">
            One-time
          </ToggleGroupItem>
          <ToggleGroupItem value="monthly" className="rounded-full! aria-pressed:bg-charcoal aria-pressed:text-cream">
            Monthly
          </ToggleGroupItem>
        </ToggleGroup>

        {stripePromise ? (
          <>
            <Field>
              <FieldTitle id="amount-label" className="sr-only">
                Choose an amount
              </FieldTitle>
              <ToggleGroup
                aria-labelledby="amount-label"
                value={[amount]}
                onValueChange={value => value[0] && setAmount(value[0])}
                className="grid w-full gap-2 sm:grid-cols-2"
              >
                {gifts.map(gift => (
                  <ToggleGroupItem
                    key={gift.amount}
                    value={String(gift.amount)}
                    className="h-auto flex-col items-start gap-0.5 rounded-2xl bg-charcoal/8 px-4 py-3 text-left whitespace-normal hover:bg-charcoal/15 hover:text-charcoal aria-pressed:bg-pink aria-pressed:text-charcoal"
                  >
                    <span className="font-heading text-2xl">{usd(gift.amount)}</span>
                    <span className="text-xs leading-tight font-normal">{gift.impact}</span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor="custom-amount">Or enter your own amount ($)</FieldLabel>
              <Input
                id="custom-amount"
                inputMode="numeric"
                value={amount}
                onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
                className="h-11"
              />
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="cover-fees" checked={coverFees} onCheckedChange={checked => setCoverFees(checked)} />
              <FieldLabel htmlFor="cover-fees" className="font-normal">
                Add 3% to cover processing fees so 100% of my gift goes to the mission
              </FieldLabel>
            </Field>
            <Button type="submit" size="xl" className="w-full" disabled={pending || !dollars}>
              {pending ? 'One moment…' : `Donate ${dollars ? usd(total) : ''}${monthly ? ' monthly' : ''}`}
            </Button>
            <p aria-live="polite" className="text-sm text-destructive empty:hidden">
              {error}
            </p>
          </>
        ) : (
          <>
            <ul className="flex flex-col gap-2">
              {gifts.map(gift => (
                <li key={gift.amount} className="flex items-baseline gap-4">
                  <span className="w-20 shrink-0 font-heading text-2xl">{usd(gift.amount)}</span>
                  <span className="text-sm leading-snug">{gift.impact}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-charcoal/70">Choose any amount at secure checkout.</p>
            <Button
              size="xl"
              className="w-full"
              render={<a href={legacyCheckout(monthly)} target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
            >
              {monthly ? 'Donate monthly' : 'Donate'} <ArrowUpRightIcon />
            </Button>
          </>
        )}

        <p className="text-sm">
          <strong>Give monthly:</strong>{' '}
          <Button
            type="button"
            variant="link"
            className="h-auto p-0 text-sm text-charcoal underline decoration-2 underline-offset-4"
            onClick={() => {
              setAmount('10');
              setMonthly(true);
            }}
          >
            $10/month
          </Button>{' '}
          walks alongside us all year long.
        </p>
        <a
          href="#founding"
          className="flex items-center gap-4 rounded-2xl p-4 ring-1 ring-charcoal/15 transition-colors hover:bg-pink"
        >
          <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-heading text-2xl">$10,000+</span>
            <strong className="leading-snug">Become a Founding Circle member</strong>
          </span>
          <ArrowRightIcon aria-hidden className="ml-auto size-5 shrink-0" />
        </a>
      </FieldGroup>
    </form>
  );
}
