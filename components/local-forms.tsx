'use client';

import { useEffect, useState } from 'react';
import { FormCard, RadioField, TextAreaField, TextField } from '@/components/inquiry-form';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldLabel } from '@/components/ui/field';
import { firstName, SEND_FAILED, sendInquiry } from '@/lib/inquiry';

// Radio label → the short form used in the notification subject line.
const options = {
  guide: 'Local Guide Feature (6-month minimum)',
  trade: 'Treat Our Team (trade)',
  event: 'Event Partner Spot',
  gift: 'Gifting product to the volunteer team',
  nonprofit: 'Nonprofit Collaboration',
} as const;
const short: Record<string, string> = {
  [options.guide]: 'Local Guide Feature',
  [options.trade]: 'Treat Our Team',
  [options.event]: 'Event Partner Spot',
  [options.gift]: 'Volunteer Team Gift',
  [options.nonprofit]: 'Nonprofit Collaboration',
};

export type LocalOption = keyof typeof options;

const EVENT = 'ngwa:local-interest';
const select = (option: LocalOption) => window.dispatchEvent(new CustomEvent(EVENT, { detail: options[option] }));

// The button on each "Ways to plug in" card: jumps to the form with that option already selected.
export function InterestButton({ option, children }: { option: LocalOption; children: React.ReactNode }) {
  return (
    <Button size="xl" render={<a href="#inquiry" onClick={() => select(option)} />} nativeButton={false}>
      {children}
    </Button>
  );
}

// The same jump as a text link, for the product options.
export function InterestLink({
  option,
  className,
  children,
}: {
  option: LocalOption;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href="#inquiry" onClick={() => select(option)} className={className}>
      {children}
    </a>
  );
}

// Local Partnerships inquiry (brief section 7). The fields for the selected option are required too.
export function LocalInquiryForm() {
  const [as, setAs] = useState('');
  const [interest, setInterest] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [mailApp, setMailApp] = useState(false);

  useEffect(() => {
    const onInterest = (e: Event) => setInterest((e as CustomEvent<string>).detail);
    window.addEventListener(EVENT, onInterest);
    return () => window.removeEventListener(EVENT, onInterest);
  }, []);

  async function onSubmit(data: FormData) {
    const get = (key: string) => String(data.get(key) ?? '').trim();
    if (!as) return setError('Let us know who you’re reaching out as.');
    if (!interest) return setError('Pick the option you’re interested in.');

    const rows = [
      ['Name', get('name')],
      ['Email', get('email')],
      ['Business or organization', get('business')],
      ['Website or Instagram', get('website')],
      ['Reaching out as', as],
      ['Interested in', interest],
      ['Offer', get('offer')],
      ['Team members who can attend', get('team-size')],
      ['Content and goal', get('content')],
      ['Proposed date(s)', get('dates')],
      ['The walk or event', get('event')],
      ['Their team will manage', get('operations')],
      ['Anything else', get('notes')],
      // No mailing list is wired up yet, so the opt-in travels with the inquiry for the team to act on.
      ['Keep me in the loop', data.get('stayInLoop') ? 'Yes' : 'No'],
    ] as const;
    const result = await sendInquiry(`Local inquiry: ${get('business')} | ${short[interest]}`, rows, data);
    if (result === 'failed') return setError(SEND_FAILED);
    setMailApp(result === 'mail-app');
    setDone(
      `Thank you, ${firstName(get('name'))}! We read every inquiry and truly appreciate you thinking of us. If it’s a fit, someone from our team will reach out.`
    );
  }

  return (
    <FormCard onSubmit={onSubmit} submit="Submit" done={done} mailApp={mailApp} error={error}>
      <TextField id="name" label="Name" required autoComplete="name" />
      <TextField id="email" label="Email" type="email" required autoComplete="email" />
      <TextField id="business" label="Business or organization name" required autoComplete="organization" />
      <TextField id="website" label="Website or Instagram" required />
      <RadioField
        id="as"
        label="I’m reaching out as:"
        options={['A local business', 'A local nonprofit']}
        value={as}
        onValueChange={setAs}
      />
      <RadioField
        id="interest"
        label="I’m interested in:"
        options={Object.values(options)}
        value={interest}
        onValueChange={setInterest}
      />
      {interest === options.trade && (
        <>
          <TextField id="offer" label="What would you like to offer?" required />
          <TextField id="team-size" label="How many team members can attend?" required />
          <TextAreaField id="content" label="What content are you hoping for, and what’s your goal?" required />
        </>
      )}
      {interest === options.nonprofit && (
        <>
          <TextField id="dates" label="Proposed date(s)" required />
          <TextAreaField id="event" label="Describe the walk or event" required />
          <TextField
            id="operations"
            label="What will your team manage?"
            hint="sign-ups, setup, supplies, etc."
            required
          />
        </>
      )}
      <TextAreaField id="notes" label="Anything else we should know?" hint="optional" />
      <Field orientation="horizontal" className="items-start rounded-2xl border border-pink/40 bg-pink/10 p-4">
        <Checkbox id="stay-in-loop" name="stayInLoop" value="yes" defaultChecked className="mt-0.5" />
        <FieldLabel htmlFor="stay-in-loop" className="font-normal">
          <span>
            <strong className="font-semibold">Keep me in the loop</strong> about all opportunities to work with No Girl
            Walks Alone, beyond what I&apos;m submitting today (events, gifting, features and more).
          </span>
        </FieldLabel>
      </Field>
    </FormCard>
  );
}

// "Share your favorite spot" (guide brief section 7). Nothing is published automatically.
export function ShareSpotForm() {
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [mailApp, setMailApp] = useState(false);

  async function onSubmit(data: FormData) {
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const rows = [
      ['Place name', get('place')],
      ['Best spot for', get('best-for')],
      ['Why they love it', get('why')],
      ['Website or Instagram', get('spot-link')],
      ['First name', get('first-name')],
    ] as const;
    const result = await sendInquiry(`Local Guide suggestion: ${get('place')}`, rows, data);
    if (result === 'failed') return setError(SEND_FAILED);
    setMailApp(result === 'mail-app');
    setDone('Thanks for sharing! We love discovering new spots through our community.');
  }

  return (
    <FormCard onSubmit={onSubmit} submit="Share my spot" done={done} mailApp={mailApp} error={error}>
      <TextField id="place" label="Place name" required />
      <TextField id="best-for" label="It’s the best spot for…" hint="e.g. brunch, a first date, a rainy day" required />
      <TextAreaField id="why" label="Why do you love it?" required />
      <TextField id="spot-link" label="Website or Instagram" hint="optional" />
      <TextField id="first-name" label="Your first name" hint="optional, so we can give you a shout-out" />
    </FormCard>
  );
}
