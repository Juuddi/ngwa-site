import { cacheLife } from 'next/cache';

// The next dated walks, read from Sweatpals so the home page ticket, /upcoming-walks and the plain-text site
// follow whatever NGWA publishes there: the weekly Wednesday walk, special walks, and skipped weeks alike.
//
// This is the public search endpoint Sweatpals' own host page and embed widget call. It is not a documented
// API, so every failure falls back to an empty list and the pages show the standing weekly walk instead.
const SEARCH_URL = 'https://ilove.sweatpals.com/api/events/public/search';
// NGWA's host id on Sweatpals (sweatpals.com/host/nogirlwalksalone).
const HOST_ID = '9e498b9d-9a45-46b6-a9e1-a160138592a3';

export type UpcomingWalk = {
  /** Event name on Sweatpals, e.g. "Evening Wednesday Walk". */
  label: string;
  /** "Wed Dec 9th", in the event's own time zone. */
  date: string;
  /** "6:30 pm", in the event's own time zone. */
  time: string;
  /** Local calendar date, "2026-12-09". */
  iso: string;
  rsvp: string;
};

type SweatpalsEvent = { name: string; alias: string; instance: string; shortLocalInstance: string; tzid: string };

const isEvent = (e: unknown): e is SweatpalsEvent =>
  typeof e === 'object' &&
  e !== null &&
  (['name', 'alias', 'instance', 'tzid'] as const).every(key => typeof (e as SweatpalsEvent)[key] === 'string') &&
  /^\d{4}-\d{2}-\d{2}$/.test((e as SweatpalsEvent).shortLocalInstance);

const ordinal = (n: number) =>
  `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;

function toWalk(event: SweatpalsEvent): UpcomingWalk {
  // shortLocalInstance is already the local calendar date, so format it as UTC to keep the day from shifting.
  const day = new Date(`${event.shortLocalInstance}T00:00:00Z`);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(day);
  const time = new Intl.DateTimeFormat('en-US', { timeZone: event.tzid, hour: 'numeric', minute: '2-digit' })
    .format(new Date(event.instance))
    .replace(/\s/g, ' ')
    .toLowerCase();

  return {
    label: event.name,
    date: `${part({ weekday: 'short' })} ${part({ month: 'short' })} ${ordinal(day.getUTCDate())}`,
    time,
    iso: event.shortLocalInstance,
    rsvp: `https://sweatpals.com/event/${encodeURIComponent(event.alias)}/${event.shortLocalInstance}`,
  };
}

// Soonest first; empty when Sweatpals can't be reached. Cached, so pages stay static and Sweatpals is asked at
// most every five minutes. `expire` caps how long a finished or cancelled walk can linger on a quiet site: past
// fifteen minutes the next visitor waits for a fresh answer rather than seeing the old one.
export async function getUpcomingWalks(limit = 4): Promise<UpcomingWalk[]> {
  'use cache';
  cacheLife({ stale: 300, revalidate: 300, expire: 900 });

  try {
    const res = await fetch(SEARCH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // One entry per occurrence, from now on, so a special walk lands in order between the weekly ones.
      body: JSON.stringify({ creatorsIds: [HOST_ID], sort: 'instance', limit }),
    });
    if (!res.ok) return [];
    const events: unknown = await res.json();
    return Array.isArray(events) ? events.filter(isEvent).map(toWalk) : [];
  } catch {
    return [];
  }
}
