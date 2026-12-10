'use client';

import { useState } from 'react';
import { CheckboxField, FormCard, RadioField, TextAreaField, TextField } from '@/components/inquiry-form';
import { firstName, SEND_FAILED, sendInquiry } from '@/lib/inquiry';

const DIRECT = 'The brand directly';
const AGENCY = 'An agency, on behalf of a brand';

// Checkbox label → the short form used in the notification subject line.
const interests: Record<string, string> = {
  'Product sampling at a walk': 'Sampling',
  'Brand presence at a weekly walk (tabling, ambassadors)': 'Brand presence',
  'A brand-hosted walk': 'Hosted walk',
  'A custom event or activation': 'Custom event',
  'Content & social collaboration': 'Content',
  'A multi-walk partnership': 'Multi-walk',
  'Not sure yet. Let’s dream it up together!': 'Not sure yet',
};

// Brand Partnerships inquiry (brief section 9). The "Estimated budget" field is left out until NGWA sets the
// ranges or decides to drop it.
export function BrandInquiryForm() {
  const [from, setFrom] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [mailApp, setMailApp] = useState(false);

  async function onSubmit(data: FormData) {
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const picked = data.getAll('imagining').map(String);
    if (!from) return setError('Let us know who you’re reaching out from.');
    if (!picked.length) return setError('Pick at least one thing you’re imagining.');

    const agency = from === AGENCY;
    const result = await sendInquiry(
      `New brand inquiry: ${firstName(get('name'))} from ${get('brand')}${agency ? ' (Agency)' : ''} | ${picked.map(p => interests[p]).join(', ')}`,
      [
        ['Name', get('name')],
        ['Email', get('email')],
        ['Title / Role', get('role')],
        ['Reaching out from', from],
        ['Brand', get('brand')],
        ['Agency', agency ? get('agency') : ''],
        ['Imagining', picked.join('; ')],
        ['Ideal timing', get('timing')],
        ['Campaign details', get('details')],
      ],
      data
    );
    if (result === 'failed') return setError(SEND_FAILED);
    setMailApp(result === 'mail-app');
    setDone(
      `Thank you, ${firstName(get('name'))}! We’ve received your inquiry and we’re excited to learn more. Someone from our team will be in touch soon to set up a call.`
    );
  }

  return (
    <FormCard onSubmit={onSubmit} submit="Send inquiry" done={done} mailApp={mailApp} error={error}>
      <TextField id="name" label="Name" required autoComplete="name" />
      <TextField id="email" label="Email" type="email" required autoComplete="email" />
      <TextField id="role" label="Title / Role" hint="optional" autoComplete="organization-title" />
      <RadioField
        id="from"
        label="I’m reaching out from:"
        options={[DIRECT, AGENCY]}
        value={from}
        onValueChange={setFrom}
      />
      <TextField id="brand" label="Brand you’re representing" required />
      {from === AGENCY && <TextField id="agency" label="Agency name" autoComplete="organization" />}
      <CheckboxField
        id="imagining"
        label="What are you imagining?"
        hint="select all that apply"
        options={Object.keys(interests)}
      />
      <TextField id="timing" label="Ideal timing" hint="optional, e.g. “Spring 2027” or a specific date" />
      <TextAreaField
        id="details"
        label="Campaign details"
        hint="optional: tell us about your goals, product or audience"
      />
    </FormCard>
  );
}
