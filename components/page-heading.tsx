import type { NavEntry } from '@/lib/nav';

// Title and subtitle straight from the page's NavEntry, so the <h1> matches <title> and the OG card.
export function PageHeading({ entry }: { entry: Pick<NavEntry, 'title' | 'description'> }) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-4xl font-semibold tracking-tight">{entry.title}</h1>
      <p className="max-w-prose text-muted-foreground">{entry.description}</p>
    </div>
  );
}
