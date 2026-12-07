import Image from 'next/image';
import { cn } from '@/lib/utils';

// A phone with a screenshot on its screen: a story, a profile, a TikTok. Pass the width in className; the frame
// keeps an iPhone's proportions and the screenshot covers it from the top.
export function PhoneFrame({
  src,
  alt,
  sizes = '16rem',
  island = true,
  className,
  children,
}: {
  src: string;
  alt: string;
  sizes?: string;
  // Draw the camera island. Leave it off for screenshots that already show the status bar.
  island?: boolean;
  className?: string;
  // Drawn over the screenshot, inside the screen: a camera UI, a caption.
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative aspect-[9/19] shrink-0 rounded-[2.75rem] bg-charcoal p-2 shadow-[0_30px_60px_-30px_rgb(43_37_32/0.7)] ring-1 ring-white/10',
        className
      )}
    >
      <div className="relative size-full overflow-hidden rounded-[2.25rem] bg-clay">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        {island ? (
          <span aria-hidden className="absolute top-2.5 left-1/2 h-5 w-1/3 -translate-x-1/2 rounded-full bg-charcoal" />
        ) : null}
        {children}
      </div>
    </div>
  );
}
