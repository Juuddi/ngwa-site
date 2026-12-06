'use client';

import { useEffect, useRef, useState } from 'react';

// Counts from 0 to `value` as it scrolls up the bottom 45% of the viewport, and never counts back down.
// Server-renders the final number, so it reads correctly without JS and for reduced-motion users.
export function CountUp({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let best = -1;
    const update = () => {
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh - el.getBoundingClientRect().top) / (vh * 0.45)));
      if (p <= best) return;
      best = p;
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p === 1) stop();
    };
    const stop = () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return stop;
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {shown.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
