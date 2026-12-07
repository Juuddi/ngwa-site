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
  tone = 'dark',
  className,
}: {
  eyebrow: string;
  image?: { src: string; position?: string };
  title: React.ReactNode;
  children?: React.ReactNode;
  /** Optional content for a right-hand column beside the text on large screens (it stacks below on mobile). */
  aside?: React.ReactNode;
  /** `light` swaps the dark band for a soft pink gradient with charcoal type (and tells the header to match). */
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const light = tone === 'light';
  const text = (
    <>
      <p className={cn('eyebrow', light ? 'text-berry' : 'text-pink')}>{eyebrow}</p>
      <h1 className="max-w-4xl text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.95]">{title}</h1>
      <span aria-hidden className="h-1.5 w-16 rounded-full bg-pink" />
      {children}
    </>
  );

  return (
    <section
      data-hero-tone={tone}
      className={cn(
        'relative isolate overflow-hidden',
        light ? 'bg-gradient-to-br from-[#ffd6ee] via-[#ffe9f5] to-cream text-charcoal' : 'bg-charcoal text-cream',
        className
      )}
    >
      {image && !light && (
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
      <WalkingPath className={cn('absolute inset-0 -z-10 size-full', light ? 'opacity-40' : 'opacity-60')} />
      <div
        aria-hidden
        className={cn(
          'absolute -top-40 -left-40 -z-20 size-[32rem] rounded-full blur-[120px]',
          light ? 'bg-pink/30' : 'bg-pink/20'
        )}
      />
      {aside ? (
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pt-36 pb-14 md:px-8 md:pt-40 md:pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-32">
          <div className="flex flex-col gap-6">{text}</div>
          {aside}
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pt-40 pb-16 md:px-8 md:pt-48 md:pb-24">
          {text}
        </div>
      )}
    </section>
  );
}
