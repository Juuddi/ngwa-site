'use client';

import { ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import { Photo } from '@/components/photo';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

export type CaseStudy = {
  tag: string;
  name: string;
  body?: React.ReactNode;
  points?: readonly string[];
  // Logo on a transparent background, dark artwork. It is inverted in dark mode.
  logo?: { src: string; width: number; height: number };
  // Photos sit two across, `wide` ones cropped landscape and the rest portrait. A single photo spans the column.
  photos?: readonly { src: string; alt: string; wide?: boolean }[];
  links?: readonly { label: string; href: string }[];
};

// Past partnerships, one brand per slide: logo, event photos and what was done.
export function PartnerCarousel({ studies }: { studies: readonly CaseStudy[] }) {
  return (
    <Carousel opts={{ align: 'start' }} aria-label="Past partnerships" className="flex flex-col gap-6">
      <CarouselContent>
        {studies.map((study, i) => (
          <CarouselItem key={study.name} aria-label={`${i + 1} of ${studies.length}: ${study.name}`}>
            <article
              className={cn(
                'grid h-full content-start gap-8 rounded-3xl bg-card p-6 ring-1 ring-border md:p-10 lg:gap-12',
                study.photos?.length && 'lg:grid-cols-2'
              )}
            >
              {study.photos?.length ? (
                <div className="grid grid-cols-2 content-start gap-3">
                  {study.photos.map((photo, _, photos) => (
                    <Photo
                      key={photo.src}
                      src={photo.src}
                      alt={photo.alt}
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      className={cn(
                        photo.wide ? 'aspect-[4/3]' : 'aspect-[3/4]',
                        photos.length === 1 && 'col-span-2 aspect-[3/2]'
                      )}
                    />
                  ))}
                </div>
              ) : null}
              <div className="flex flex-col gap-5">
                {study.logo ? (
                  <Image
                    src={study.logo.src}
                    alt={`${study.name} logo`}
                    width={study.logo.width}
                    height={study.logo.height}
                    className="h-10 w-auto self-start dark:invert"
                  />
                ) : null}
                <p className="eyebrow text-berry dark:text-pink">{study.tag}</p>
                <h3 className="text-4xl leading-tight">{study.name}</h3>
                {study.body ? <p className="text-lg leading-relaxed text-muted-foreground">{study.body}</p> : null}
                {study.points?.length ? (
                  <ul className="flex flex-wrap gap-2">
                    {study.points.map(point => (
                      <li key={point} className="rounded-full bg-muted px-4 py-1.5 text-sm font-medium">
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {study.links?.length ? (
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {study.links.map(link => (
                      <Button
                        key={link.href}
                        variant="outline"
                        render={<a href={link.href} target="_blank" rel="noopener noreferrer" />}
                        nativeButton={false}
                      >
                        {link.label}
                        <ArrowUpRightIcon data-icon="inline-end" />
                      </Button>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex justify-end gap-2">
        <CarouselPrevious size="icon-lg" className="static inset-auto my-0" />
        <CarouselNext size="icon-lg" className="static inset-auto my-0" />
      </div>
    </Carousel>
  );
}
