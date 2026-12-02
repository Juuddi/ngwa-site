import { Kalam } from 'next/font/google';
import { cn } from '@/lib/utils';

// Handwriting for the founder's journal and the scrapbook on the About page.
export const handwriting = Kalam({ weight: '400', subsets: ['latin'], display: 'swap' });

// A page from a notebook: ruled-paper margin line, handwritten entries, one phrase run over with a highlighter.
export function JournalEntry({
  dateline,
  entries,
  highlight,
  signoff,
  className,
}: {
  dateline?: string;
  entries: readonly string[];
  highlight?: string;
  signoff: string;
  className?: string;
}) {
  const mark = (text: string) => {
    const at = highlight ? text.indexOf(highlight) : -1;
    if (!highlight || at === -1) return text;
    return (
      <>
        {text.slice(0, at)}
        <mark className="bg-transparent bg-[linear-gradient(transparent_55%,rgb(254_100_194/0.4)_55%)] text-inherit">
          {highlight}
        </mark>
        {text.slice(at + highlight.length)}
      </>
    );
  };

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-3xl bg-card py-8 pr-6 pl-14 text-card-foreground shadow-[0_24px_60px_-30px_rgb(43_37_32/0.6)] md:py-10 md:pr-10 md:pl-20',
        handwriting.className,
        className
      )}
    >
      <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-pink/70 md:left-14" />
      {dateline ? <p className="mb-3 text-lg text-berry dark:text-pink">{dateline}</p> : null}
      <div className="flex flex-col gap-4 text-lg leading-relaxed md:text-xl">
        {entries.map(entry => (
          <p key={entry}>{mark(entry)}</p>
        ))}
      </div>
      <p className="mt-6 text-3xl text-berry dark:text-pink">{signoff}</p>
    </article>
  );
}
