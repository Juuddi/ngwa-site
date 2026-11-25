'use server';

import { headers } from 'next/headers';
import { palette } from '@/lib/palette';
import { campaign, FEE_RATE, MAX_DONATION, MIN_DONATION, stripe } from '@/lib/donations';

export type DonationRequest = { amount: number; monthly: boolean; coverFees: boolean };

// Creates the Stripe Checkout Session that the donation form then mounts on the page (embedded checkout).
// The amount comes from the browser, so it is validated again here. Returns the session's client secret.
export async function createDonationSession({ amount, monthly, coverFees }: DonationRequest) {
  if (!stripe) return { error: 'Donations are not set up yet.' };
  if (!Number.isInteger(amount) || amount < MIN_DONATION || amount > MAX_DONATION) {
    return {
      error: `Enter a whole-dollar amount between $${MIN_DONATION} and $${MAX_DONATION.toLocaleString('en-US')}.`,
    };
  }

  const origin = (await headers()).get('origin');
  const metadata = { campaign: campaign.tag, gift: String(amount), cover_fees: String(coverFees) };

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded_page',
      mode: monthly ? 'subscription' : 'payment',
      submit_type: 'donate',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            unit_amount: Math.round(amount * 100 * (coverFees ? 1 + FEE_RATE : 1)),
            product_data: { name: monthly ? 'Monthly donation' : 'Donation' },
            ...(monthly && { recurring: { interval: 'month' as const } }),
          },
        },
      ],
      // Metadata does not carry over between Stripe objects, so tag the one the progress bar searches.
      ...(monthly ? { subscription_data: { metadata } } : { payment_intent_data: { metadata } }),
      metadata,
      // White, so the embed stands apart from the cream donation card, with the site's pink pill button.
      branding_settings: {
        background_color: '#ffffff',
        button_color: palette.pink,
        border_style: 'pill',
        font_family: 'inter',
      },
      return_url: `${origin}/donate/thank-you`,
    });
    return { clientSecret: session.client_secret };
  } catch {
    return { error: 'Something went wrong starting your donation. Please try again.' };
  }
}
