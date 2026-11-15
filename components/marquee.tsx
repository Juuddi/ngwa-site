import { cn } from '@/lib/utils';

// Endless ticker. The items render twice so the -50% translate loops seamlessly; the copy is aria-hidden.
export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map(item => (
        <li key={item} className="flex items-center gap-8 pr-8 font-heading text-2xl whitespace-nowrap md:text-4xl">
          {item}
          <span aria-hidden className="text-base md:text-xl">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn('overflow-hidden py-4 md:py-5', className)}>
      <div className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
