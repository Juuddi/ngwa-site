// A meandering route across the hero: a faint dotted trail with a pink line that draws itself in on load,
// and a few "stops" along the way. Purely decorative.
const route =
  'M -40 640 C 140 560, 220 700, 380 610 S 600 420, 760 500 S 980 700, 1120 560 S 1300 300, 1480 380 S 1620 520, 1700 420';

const stops = [
  [380, 610],
  [760, 500],
  [1120, 560],
  [1480, 380],
] as const;

export function WalkingPath({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none" className={className}>
      <path d={route} stroke="currentColor" strokeOpacity="0.14" strokeWidth="2" strokeDasharray="2 14" />
      <path
        d={route}
        pathLength={1}
        stroke="var(--color-pink)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1"
        style={{ ['--path-length' as string]: 1, animation: 'path-draw 3.2s cubic-bezier(.6,.1,.2,1) .2s both' }}
      />
      {stops.map(([cx, cy], i) => (
        <g
          key={cx}
          className="animate-in fade-in zoom-in-50 fill-mode-both duration-500"
          style={{ animationDelay: `${0.9 + i * 0.6}s` }}
        >
          <circle cx={cx} cy={cy} r="16" fill="var(--color-pink)" fillOpacity="0.2" />
          <circle cx={cx} cy={cy} r="6" fill="var(--color-pink)" />
        </g>
      ))}
    </svg>
  );
}
