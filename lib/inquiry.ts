import { deliverInquiry } from '@/lib/inquiry-action';
import { siteEmail } from '@/lib/site';

export type InquiryRow = readonly [label: string, value: string];

// Name of the hidden field FormCard adds to every form to catch bots.
export const TRAP_FIELD = 'fax';

export const SEND_FAILED = `Something went wrong sending that. Please try again, or email us at ${siteEmail}.`;

// The single hand-off point for every inquiry form: emails the team through the server action. `data` is the
// submitted form, read here for the visitor's email (the reply-to) and the bot trap. Until the mail backend is
// configured (no RESEND_API_KEY), it opens a pre-filled email in the visitor's mail app and says so.
export async function sendInquiry(
  subject: string,
  rows: readonly InquiryRow[],
  data: FormData
): Promise<'sent' | 'mail-app' | 'failed'> {
  const field = (name: string) => String(data.get(name) ?? '').trim();
  const result = await deliverInquiry(subject, rows, field('email'), field(TRAP_FIELD)).catch(() => 'failed' as const);
  if (result !== 'no-backend') return result;

  const body = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  window.location.href = `mailto:${siteEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'mail-app';
}

export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? '';
