'use client';

import createGlobe from 'cobe';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const austin: [number, number] = [30.27, -97.74];

// Pink land dots on a dark sphere, turning slowly with Austin marked in cream. Holds still for reduced motion.
export function StoryGlobe({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Start with Austin facing the viewer (cobe's longitude-to-phi conversion).
    let phi = Math.PI - ((austin[1] * Math.PI) / 180 - Math.PI / 2);
    const size = el.offsetWidth * 2;
    const globe = createGlobe(el, {
      devicePixelRatio: 2,
      width: size,
      height: size,
      phi,
      theta: 0.35,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 24000,
      mapBrightness: 10,
      baseColor: [254 / 255, 100 / 255, 194 / 255],
      markerColor: [245 / 255, 239 / 255, 230 / 255],
      glowColor: [1, 0.75, 0.9],
      markers: [{ location: austin, size: 0.09 }],
      onRender: state => {
        if (still) return;
        phi += 0.004;
        state.phi = phi;
      },
    });
    return () => globe.destroy();
  }, []);

  return <canvas ref={canvas} aria-hidden className={cn('aspect-square w-full', className)} />;
}
