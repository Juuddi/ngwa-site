'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

const photos = ['/photos/walk-rain-1.jpg', '/photos/walk-rain-2.jpg', '/photos/walk-rain-3.jpg'] as const;

// Photos from rainy walks. Advances on its own every 3.5s, except under reduced motion or while hovered/focused.
export function RainCarousel({ className }: { className?: string }) {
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
    }, 3500);
    return () => {
      clearInterval(timer);
      api.off('select', onSelect);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      aria-label="Photos from rainy walks"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      className={cn('overflow-hidden rounded-3xl bg-clay shadow-[0_20px_50px_-30px_rgb(43_37_32/0.6)]', className)}
    >
      <CarouselContent className="ml-0">
        {photos.map(src => (
          <CarouselItem key={src} className="relative aspect-square pl-0">
            <Image
              src={src}
              alt="Walkers smiling on a rainy walk"
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <p className="absolute top-4 left-4 rounded-full bg-charcoal/80 px-3.5 py-2 text-sm font-bold text-cream">
        <span aria-hidden>☔ </span>Rain or shine, we walk
      </p>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === selected}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              i === selected ? 'w-6 bg-pink' : 'w-2 bg-white/60'
            )}
          />
        ))}
      </div>
    </Carousel>
  );
}
