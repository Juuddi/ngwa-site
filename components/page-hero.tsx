import Image from 'next/image';
import { WalkingPath } from '@/components/walking-path';
import { cn } from '@/lib/utils';

// Opening band for every interior page. It is always dark because the header starts transparent with cream
// type (see HeaderFrame). Title is the page <h1>; pass the NavEntry title so it matches <title> and the OG card.
export function PageHero({
  eyebrow,
  title,
  image,
  children,
  aside,
  className,
}: {
  eyebrow: string;
  image?: { src: string; position?: string };
  title: React.ReactNode;
  children?: React.ReactNode;
  // Optional right-hand column on desktop (stacks below on mobile), such as the Donate page's form.
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('relative isolate overflow-hidden bg-charcoal text-cream', className)}>
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-30 object-cover"
            style={{ objectPosition: image.position }}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-gradient-to-tr from-charcoal via-charcoal/80 to-charcoal/40"
          />
        </>
      )}
      <WalkingPath className="absolute inset-0 -z-10 size-full opacity-60" />
      <div aria-hidden className="absolute -top-40 -left-40 -z-20 size-[32rem] rounded-full bg-pink/20 blur-[120px]" />
      <div
        className={cn(
          'mx-auto w-full max-w-7xl px-5 pt-40 pb-16 md:px-8 md:pt-48 md:pb-24',
          aside && 'grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-32'
        )}
      >
        <div className="flex flex-col gap-6">
          <p className="eyebrow text-pink">{eyebrow}</p>
          <h1
            className={cn(
              'max-w-4xl text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.95]',
              aside && 'lg:text-[clamp(3rem,5vw,4.75rem)]'
            )}
          >
            {title}
          </h1>
          <span aria-hidden className="h-1.5 w-16 rounded-full bg-pink" />
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
