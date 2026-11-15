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
  className,
}: {
  eyebrow: string;
  image?: { src: string; position?: string };
  title: React.ReactNode;
  children?: React.ReactNode;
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
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pt-40 pb-16 md:px-8 md:pt-48 md:pb-24">
        <p className="eyebrow text-pink">{eyebrow}</p>
        <h1 className="max-w-4xl text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.95]">{title}</h1>
        <span aria-hidden className="h-1.5 w-16 rounded-full bg-pink" />
        {children}
      </div>
    </section>
  );
}
