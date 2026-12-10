'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

export type TeamSlide = { alt: string; src?: string; video?: string; position?: string };

// Small rotating carousel of team life, two photos or short muted clips at a time. Advances on its own every 4s, except under
// reduced motion or while hovered/focused. A clip's poster shows under reduced motion.
export function TeamCarousel({ slides, className }: { slides: readonly TeamSlide[]; className?: string }) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on('select', onSelect);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => void api.off('select', onSelect);
    const timer = setInterval(() => {
      if (!paused.current) api.scrollNext();
    }, 4000);
    return () => {
      clearInterval(timer);
      api.off('select', onSelect);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true, align: 'start' }}
      aria-label="What it's like to be on the team"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      className={cn('flex flex-col gap-3', className)}
    >
      <CarouselContent className="-ml-3">
        {slides.map(slide => {
          const src = slide.video ? `/photos/${slide.video}-poster.jpg` : slide.src!;
          return (
            <CarouselItem key={slide.alt} className="basis-1/2 pl-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-clay">
                <Image
                  src={src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1024px) 16rem, 50vw"
                  className="object-cover"
                  style={{ objectPosition: slide.position }}
                />
                {slide.video && (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={src}
                    aria-hidden
                    className="absolute inset-0 size-full object-cover motion-reduce:hidden"
                  >
                    <source src={`/video/${slide.video}.mp4`} type="video/mp4" />
                  </video>
                )}
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <div className="flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.alt}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === selected}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              i === selected ? 'w-6 bg-berry dark:bg-pink' : 'w-2 bg-charcoal/20 dark:bg-cream/30'
            )}
          />
        ))}
      </div>
    </Carousel>
  );
}
