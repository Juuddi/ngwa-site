'use client';

import Image from 'next/image';
import { MockFrame } from 'react-mockframe';
import 'react-mockframe/styles/mockframe-iphones.css';
import { cn } from '@/lib/utils';

// An iPhone 18 Pro with a screenshot on its screen: a story, a profile, a TikTok. The device is drawn at its real
// size, about 430px wide, so set its size with a zoom in className: `[zoom:0.5]`.
export function PhoneFrame({
  src,
  alt,
  sizes = '16rem',
  fit = 'contain',
  position = 'center 37%',
  screen = '#000',
  className,
  children,
}: {
  src: string;
  alt: string;
  sizes?: string;
  // Most screenshots are a little shorter than the screen. `contain` shows all of one, with `screen` as the color
  // around it and `position` placing it; the default leaves room for the status bar, as Instagram does with a story.
  fit?: 'contain' | 'cover';
  position?: string;
  screen?: string;
  className?: string;
  // Drawn over the screenshot, inside the screen: a camera UI, a caption.
  children?: React.ReactNode;
}) {
  return (
    <div className={cn('shrink-0', className)}>
      <MockFrame device="iPhone 18 Pro" color="silver">
        <div className="relative size-full" style={{ backgroundColor: screen }}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className={fit === 'contain' ? 'object-contain' : 'object-cover'}
            style={{ objectPosition: position }}
          />
          {children}
        </div>
      </MockFrame>
    </div>
  );
}
