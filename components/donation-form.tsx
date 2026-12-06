'use client';

import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { ArrowLeftIcon, ArrowUpRightIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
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

const PRESETS = [52, 100, 250, 500, 1000, 5000];
const FEE_RATE = 0.03;
const EVENT = 'ngwa:donate';

type Choice = { amount: number; monthly?: boolean };
type Impact = { amount: number; impact: string };

// A tile or link elsewhere on the page that fills in the form and scrolls to it.
export function GiveButton({ amount, monthly, ...props }: Choice & React.ComponentProps<'a'>) {
  return (
    <a
      href="#give"
      onClick={() => window.dispatchEvent(new CustomEvent<Choice>(EVENT, { detail: { amount, monthly } }))}
      {...props}
    />
  );
}

const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }).replace(/\.00$/, '');

// Donation form (brief section 10): amount tiles and a custom amount, one-time / monthly, cover-the-fees, then
// Stripe's embedded checkout takes the card or wallet payment in place, without leaving the page.
// Pass `impacts` to show what each preset amount supports on its tile (and as a list when Stripe isn't set up).
export function DonationForm({ impacts }: { impacts?: readonly Impact[] }) {
  const presets = impacts ? impacts.map(i => i.amount) : PRESETS;
  const [monthly, setMonthly] = useState(false);
  const [amount, setAmount] = useState('100');
  const [coverFees, setCoverFees] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    const onChoice = (e: Event) => {
      const { amount, monthly } = (e as CustomEvent<Choice>).detail;
      setAmount(String(amount));
      setMonthly(monthly ?? false);
      setClientSecret('');
    };
    window.addEventListener(EVENT, onChoice);
    return () => window.removeEventListener(EVENT, onChoice);
  }, []);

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
              <FieldTitle id="amount-label">Choose an amount</FieldTitle>
              <ToggleGroup
                aria-labelledby="amount-label"
                value={[amount]}
                onValueChange={value => value[0] && setAmount(value[0])}
                className={cn('grid w-full', impacts ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-3')}
              >
                {presets.map(preset => {
                  const impact = impacts?.find(i => i.amount === preset)?.impact;
                  return (
                    <ToggleGroupItem
                      key={preset}
                      value={String(preset)}
                      className={cn(
                        'h-auto rounded-2xl bg-charcoal/8 py-3 font-heading text-2xl aria-pressed:bg-pink aria-pressed:text-charcoal md:text-3xl',
                        impact && 'flex-col items-start gap-1 px-4 py-4 text-left whitespace-normal'
                      )}
                    >
                      ${preset.toLocaleString('en-US')}
                      {impact && <span className="font-sans text-sm leading-snug font-normal">{impact}</span>}
                    </ToggleGroupItem>
                  );
                })}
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
            {impacts && (
              <Field>
                <FieldTitle>What your gift supports</FieldTitle>
                <ul className="flex flex-col gap-2">
                  {impacts.map(i => (
                    <li key={i.amount} className="flex items-baseline gap-4 rounded-2xl bg-charcoal/8 px-4 py-3">
                      <span className="w-20 shrink-0 font-heading text-2xl">{usd(i.amount)}</span>
                      <span className="text-sm leading-snug">{i.impact}</span>
                    </li>
                  ))}
                </ul>
              </Field>
            )}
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
      </FieldGroup>
    </form>
  );
}
