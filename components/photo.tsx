import Image from 'next/image';
import { cn } from '@/lib/utils';

// Community photo with soft rounded corners. The frame sets the size (pass an aspect ratio in className); the
// image covers it.
export function Photo({
  src,
  alt,
  sizes = '(min-width: 768px) 50vw, 100vw',
  position,
  priority,
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  position?: string;
  /** Load right away instead of lazily, for a photo that shows above the fold. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden rounded-3xl bg-clay', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
