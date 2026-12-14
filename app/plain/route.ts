import type { NextRequest } from 'next/server';
import { allEntries, isHidden, listedEntries } from '@/lib/nav';
import { getUpcomingWalks } from '@/lib/upcoming-walks';
import { sweatpalsUrl, weeklyWalk } from '@/lib/walks';
import { siteDescription, siteEmail, siteLinks, siteName, siteUrl } from '@/lib/site';

// Plain-text rendering of the site for terminal clients. proxy.ts rewrites `curl https://site/about`
// here with `?path=/about`. Every NavEntry renders automatically; add page-specific sections to
// `extras` if a page has content worth showing in a terminal.

const WIDTH = 72;

function wrap(text: string, width = WIDTH): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (line && line.length + 1 + word.length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const pad = (s: string, w: number) => s + ' '.repeat(Math.max(0, w - s.length));

const contact = () => [
  `  ${pad('email', 10)} ${siteEmail}`,
  ...siteLinks.map(link => `  ${pad(link.label.toLowerCase(), 10)} ${link.href}`),
  '',
];

const walk = () => [
  `  ${pad('when', 10)} Every ${weeklyWalk.day}, ${weeklyWalk.time} (walking by ${weeklyWalk.startsWalking})`,
  `  ${pad('where', 10)} ${weeklyWalk.spot.name}, ${weeklyWalk.spot.address}`,
  `  ${pad('distance', 10)} ${weeklyWalk.distance}, ${weeklyWalk.pace.toLowerCase()}`,
  `  ${pad('rsvp', 10)} ${sweatpalsUrl}`,
  '',
];

const extras: Record<string, () => string[] | Promise<string[]>> = {
  '/': () => [...walk(), ...contact()],
  '/walk-with-us': walk,
  '/upcoming-walks': async () => [
    ...(await getUpcomingWalks()).map(w => `  ${pad(`${w.date}, ${w.time}`, 22)} ${pad(w.label, 24)} ${w.rsvp}`),
    '',
  ],
};

function index(): string[] {
  const width = Math.max(...listedEntries.map(e => e.path.length));
  return ['pages', '', ...listedEntries.map(e => `  ${pad(e.path, width)}  ${e.description}`), ''];
}

export async function GET(request: NextRequest) {
  // After a proxy rewrite nextUrl is still the original request URL; the query form is for direct hits.
  const path =
    request.nextUrl.pathname === '/plain'
      ? (request.nextUrl.searchParams.get('path') ?? '/')
      : request.nextUrl.pathname;
  const entry = allEntries.find(e => e.path === path && !isHidden(e));

  const lines = entry
    ? [
        `${siteName} — ${siteDescription}`,
        '',
        `# ${entry.title}`,
        '',
        ...wrap(entry.description),
        '',
        ...((await extras[entry.path]?.()) ?? []),
        ...index(),
      ]
    : [`${path}: not found`, '', ...index()];

  const body = [...lines, `${siteUrl}${path === '/' ? '' : path}`, ''].join('\n');
  return new Response(body, {
    status: entry ? 200 : 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
}
