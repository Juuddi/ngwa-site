import { cacheLife } from 'next/cache';
import Stripe from 'stripe';
import type { Gift } from '@/components/donation-form';

// The 2027 Foundation campaign. Every donation made through the site is tagged with `campaign.tag` in Stripe
// metadata, which is how the progress bar finds them again.
export const campaign = {
  tag: 'foundation-2027',
  goal: 100_000,
  // Gifts that never touch Stripe (checks, direct mail, DAF grants), in whole dollars. Update by hand.
  raisedOffline: 535,
} as const;

// "Add 3% to cover processing fees": a flat 3% per the brief. It slightly under-covers small gifts (Stripe
// takes 2.9% + 30¢), which NGWA accepted in exchange for the simpler wording.
export const FEE_RATE = 0.03;

// TBD (client): impact descriptions will be matched to final real costs. These are the donation form's preset amounts, shared by /donate and /welcome.
export const gifts: Gift[] = [
  { amount: 52, impact: '$1 for every Wednesday walk of 2027' },
  { amount: 100, impact: 'Helps keep a month of walks free' },
  { amount: 250, impact: 'Provides first-aid kits and gear for our walk leaders' },
  { amount: 500, impact: 'Funds a walk leader’s stipend for a season' },
  { amount: 1000, impact: 'Covers a full year of essential software' },
  { amount: 5000, impact: 'Covers our legal and compliance needs for the year' },
];

export const MIN_DONATION = 1;
export const MAX_DONATION = 100_000;

// Null until STRIPE_SECRET_KEY is set, so the site builds and the Donate page renders without it.
export const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

// Dollars raised so far: one-time gifts, every paid month of the monthly gifts, and the offline total.
// Returns null when there is nothing to show, so the page can leave the progress bar out. Refunds are not
// subtracted. Cached, so the Donate page stays static and Stripe is asked at most every ten minutes.
export async function getCampaignRaised(): Promise<number | null> {
  'use cache';
  cacheLife({ stale: 300, revalidate: 600, expire: 86_400 });

  if (!stripe) return campaign.raisedOffline || null;
  try {
    let cents = 0;
    const tagged = `metadata["campaign"]:"${campaign.tag}"`;
    for await (const payment of stripe.paymentIntents.search({
      query: `${tagged} AND status:"succeeded"`,
      limit: 100,
    })) {
      cents += payment.amount_received;
    }
    for await (const subscription of stripe.subscriptions.search({ query: tagged, limit: 100 })) {
      for await (const invoice of stripe.invoices.list({ subscription: subscription.id, status: 'paid', limit: 100 })) {
        cents += invoice.amount_paid;
      }
    }
    return Math.round(cents / 100) + campaign.raisedOffline;
  } catch {
    return campaign.raisedOffline || null;
  }
}
