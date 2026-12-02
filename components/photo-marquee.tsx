import Image from 'next/image';
import { cn } from '@/lib/utils';

export type MarqueePhoto = { src: string; alt: string; wide?: boolean };

// Endless photo strip that fades out at both edges. Like Marquee, the photos render twice so the -50% translate loops
// seamlessly; the copy is aria-hidden. Hover pauses it.
export function PhotoMarquee({ photos, className }: { photos: readonly MarqueePhoto[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-4 pr-4">
      {photos.map(photo => (
        <li
          key={photo.src}
          className={cn(
            'relative h-72 shrink-0 overflow-hidden rounded-3xl bg-clay md:h-96',
            photo.wide ? 'aspect-[4/3]' : 'aspect-[3/4]'
          )}
        >
          <Image src={photo.src} alt={hidden ? '' : photo.alt} fill sizes="32rem" className="object-cover" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        'overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]',
        className
      )}
    >
      <div className="flex w-max animate-[marquee_80s_linear_infinite] hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
