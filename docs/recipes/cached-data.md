# Recipe: cached data loader

How the source sites pulled live data (GitHub events, a golf API, uptime probes) into otherwise-static pages, adapted
to Cache Components.

Rules of the model:

- Data is dynamic by default. `fetch` outside a `use cache` scope runs at request time and forces the surrounding UI
  to stream in after the static shell.
- `'use cache'` on a function caches its return value. `cacheLife()` sets how long. `cacheTag()` lets you purge it
  with `revalidateTag(tag, 'max')` from a route handler or server action.
- Route segment configs (`export const revalidate`, `dynamic`, `fetchCache`, `runtime`) are not available.
- Return values must be serializable (plain objects, arrays, strings, numbers, `ArrayBuffer`). Return `null` on
  failure so the page can render a fallback instead of crashing the build.

```ts
// lib/activity.ts
import { cacheLife, cacheTag } from 'next/cache';

export type Activity = { count: number; latest: string };

export async function getActivity(): Promise<Activity | null> {
  'use cache';
  cacheLife('minutes'); // built-ins: 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks' | 'max'
  cacheTag('activity');

  try {
    const res = await fetch('https://api.example.com/activity', {
      headers: { 'User-Agent': 'site-template' },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { items: { at: string }[] };
    return { count: json.items.length, latest: json.items[0]?.at ?? '' };
  } catch {
    return null;
  }
}
```

```tsx
// app/page.tsx
import { getActivity } from '@/lib/activity';

export default async function HomePage() {
  const activity = await getActivity();
  return <p>{activity ? `${activity.count} events, latest ${activity.latest}` : 'No activity data.'}</p>;
}
```

Because the loader is cached, the page still prerenders and the first visitor gets the cached value, refreshed in
the background after the lifetime passes.

## Things that break the prerender

`new Date()`, `Date.now()`, `Math.random()`, and `crypto.randomUUID()` in server code outside a `use cache` scope
throw at build time. Move them into a cached function, into a Client Component, or behind `await connection()`
inside a `<Suspense>` boundary.
