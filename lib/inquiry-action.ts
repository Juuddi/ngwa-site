'use server';

import { Resend } from 'resend';
import { siteName } from '@/lib/site';
import type { InquiryRow } from '@/lib/inquiry';

// Where form inquiries land, and the address they are sent from. The sender only needs to be on the domain
// verified in Resend (nogirlwalksalone.com); it is not a real mailbox. It differs from the recipient because
// Google Workspace treats outside mail claiming to come from the inbox's own address as spoofing.
// INQUIRY_TO overrides the recipient, for testing without writing to the team's inbox.
const TO = process.env.INQUIRY_TO || 'marketing@nogirlwalksalone.com';
const FROM = `${siteName} website <website@nogirlwalksalone.com>`;

// Null until RESEND_API_KEY is set, so the site builds and the forms fall back to the visitor's mail app.
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const oneLine = (text: string, max: number) => text.replace(/\s+/g, ' ').trim().slice(0, max);

export type InquiryResult = 'sent' | 'no-backend' | 'failed';

// Emails one inquiry to the team. This is a public endpoint, so it only ever writes to TO (never to an address
// from the request) and caps what it accepts. `replyTo` is the visitor's email, so the team can just hit reply.
// `trap` is the hidden form field people never see: anything in it means a bot, which gets told it worked.
export async function deliverInquiry(
  subject: string,
  rows: readonly InquiryRow[],
  replyTo: string,
  trap: string
): Promise<InquiryResult> {
  if (!resend) return 'no-backend';
  if (trap) return 'sent';

  const text = rows
    .slice(0, 30)
    .filter(([, value]) => value)
    .map(([label, value]) => `${oneLine(label, 100)}: ${value.trim().slice(0, 5000)}`)
    .join('\n');
  if (!text) return 'failed';

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      subject: oneLine(subject, 200) || 'Website inquiry',
      text,
      replyTo: /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(replyTo) ? replyTo : undefined,
    });
    if (error) console.error('Inquiry email failed:', error.name, error.message);
    return error ? 'failed' : 'sent';
  } catch (error) {
    console.error('Inquiry email failed:', error);
    return 'failed';
  }
}
