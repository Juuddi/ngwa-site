'use server';

import { createHash } from 'node:crypto';

// The client's Mailchimp audience (Audience → Settings). Not a secret; MAILCHIMP_API_KEY is.
const AUDIENCE_ID = 'e9af756254';

// Adds an email to the newsletter right away, with no confirmation email (the client's choice). `trap` is the hidden
// form field people never see: anything in it means a bot, which gets told it worked. Returns whether it worked, never
// whether the address was already on the list.
export async function joinNewsletter(
  email: string,
  firstName: string,
  lastName: string,
  trap: string
): Promise<boolean> {
  if (trap) return true;
  const address = email.trim().toLowerCase();
  if (address.length > 254 || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(address)) return false;

  const merge_fields = { FNAME: firstName.trim().slice(0, 100), LNAME: lastName.trim().slice(0, 100) };
  const member = createHash('md5').update(address).digest('hex');
  const save = async (status: { status_if_new: 'subscribed' } | { status: 'pending' }) => {
    const res = await fetch(`https://api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members/${member}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${process.env.MAILCHIMP_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email_address: address, merge_fields, ...status }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(`${res.status} ${body.title}`);
    return body.status as string;
  };

  try {
    // Current subscribers stay subscribed, with their name updated. Someone who unsubscribed goes back to `pending`,
    // so Mailchimp emails them to confirm and nobody else can put them back on the list.
    const status = await save({ status_if_new: 'subscribed' });
    if (status === 'unsubscribed' || status === 'archived') await save({ status: 'pending' });
    return true;
  } catch (error) {
    console.error('Newsletter signup failed:', error);
    return false;
  }
}
