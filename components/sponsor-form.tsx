'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { siteEmail } from '@/lib/site';

// No mail backend yet, so submitting opens a pre-filled email to NGWA. Swap the handler for a server action
// (e.g. Resend) when one is set up; the fields match the WordPress form (Name*, Email*, Message).
export function SponsorForm({ topic = 'Sponsorship inquiry' }: { topic?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${topic} from ${data.get('name')}`;
    const body = `${data.get('message') || ''}\n\n${data.get('name')} · ${data.get('email')}`;
    window.location.href = `mailto:${siteEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    'w-full rounded-2xl border border-border bg-background px-4 py-3 text-base outline-none transition-colors focus:border-pink focus:ring-3 focus:ring-pink/30';

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[2rem] bg-card p-7 ring-1 ring-border md:p-10">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="eyebrow">Name *</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="eyebrow">Email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="eyebrow">Message</span>
        <textarea
          name="message"
          rows={5}
          className={field}
          placeholder="Tell us about your brand and your ideas for an activation."
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="xl">
          Submit
        </Button>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {sent
            ? 'Thank you for your response. ✨ Your email app should open with your message.'
            : `Or email ${siteEmail}`}
        </p>
      </div>
    </form>
  );
}
