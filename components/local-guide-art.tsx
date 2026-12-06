import { cn } from '@/lib/utils';

// Decorative artwork for the Austin Local Guide page: Instagram marks, the Texas outline, the ACL flags, the
// sketched skyline and the twinkle lights. Everything here is aria-hidden; the keyframes are in globals.css.

/** Instagram's full-color logo. */
export function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <defs>
        <linearGradient id="guide-ig" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#feda75" />
          <stop offset=".35" stopColor="#fa7e1e" />
          <stop offset=".6" stopColor="#d62976" />
          <stop offset="1" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6.5" fill="url(#guide-ig)" />
      <rect x="6" y="6" width="12" height="12" rx="3.6" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.9" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.7" cy="7.3" r="1" fill="#fff" />
    </svg>
  );
}

/** Instagram's glyph in the current text color. */
export function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

// Instagram-style likes floating up from the corner of the drone credit card. Hidden when motion is reduced.
export function FloatingLikes({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute size-px motion-reduce:hidden', className)}>
      {Array.from({ length: 6 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={cn(
            'absolute top-0 left-0 opacity-0 drop-shadow-[0_2px_4px_rgb(255_48_64/0.35)]',
            i % 3 === 2 ? 'size-4' : 'size-[22px]',
            i % 2 ? 'animate-[guide-like-alt_3.6s_ease-out_infinite]' : 'animate-[guide-like_3.6s_ease-out_infinite]'
          )}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          <path
            fill="#ff3040"
            d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"
          />
        </svg>
      ))}
    </span>
  );
}

/** A big, faint Texas that sits behind the drone video. */
export function TexasOutline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 290" aria-hidden className={cn('overflow-visible', className)}>
      <path
        className="fill-white/30 stroke-berry/20"
        strokeWidth="1.6"
        strokeLinejoin="round"
        d="M62 4H124V88C140 92 150 86 166 94 182 98 196 92 212 98 226 100 240 96 252 104L256 140 258 170 264 198C252 212 236 220 222 232 208 244 196 258 190 276L192 292C178 288 166 284 158 276 150 262 142 248 132 232 122 220 110 208 96 204 84 202 76 210 68 218 58 210 50 198 42 184 30 170 16 160 2 138H62Z"
      />
    </svg>
  );
}

// ACL-style festival flags. `height` is the pole's share of the row; `banner` is the banner's length in the
// 62-wide drawing; `colors` run top to bottom.
const flags = [
  { height: 0.82, banner: 150, lean: -2, colors: ['#e86a2e', '#f39a3a', '#f7c84a', '#f6dc77', '#f2e6a6'] },
  { height: 1, banner: 185, lean: 1, colors: ['#e2336f', '#ec5f8f', '#f28fb0', '#f6b9cf', '#f8d9e5'] },
  { height: 0.9, banner: 165, lean: -1, colors: ['#2f2b27', '#1f6e3c', '#3f9a57', '#7cc27a', '#e6dfa2'] },
  { height: 0.86, banner: 165, lean: 2, colors: ['#2f7fc4', '#4e9ad6', '#79b7e5', '#a8d2f0', '#d5e9f7'] },
] as const;

// Four static flags standing on the bottom edge of their container. Each band's free edge bulges in and out
// alternately, which reads as fabric without any animation.
export function AclFlags({ className }: { className?: string }) {
  const width = 48;
  return (
    <div aria-hidden className={cn('pointer-events-none flex items-end gap-2', className)}>
      {flags.map(flag => {
        const band = flag.banner / flag.colors.length;
        return (
          <span
            key={flag.colors[0]}
            className="relative block w-9 origin-bottom"
            style={{ height: `${flag.height * 100}%`, rotate: `${flag.lean}deg` }}
          >
            <span className="absolute inset-y-0 left-[1.5px] w-0.5 rounded-full bg-limestone" />
            <span className="absolute -top-px left-px size-[3px] rounded-full bg-limestone" />
            <svg viewBox={`0 0 62 ${flag.banner + 10}`} className="relative block w-full overflow-visible">
              {flag.colors.map((color, i) => {
                const y = 6 + i * band;
                const bulge = 5 + width + 5 * (i % 2 ? -1 : 1);
                return (
                  <path
                    key={color}
                    fill={color}
                    d={`M5 ${y}L${5 + width} ${y + 1.5}Q${bulge} ${y + band / 2} ${5 + width} ${y + band + 1.5}L5 ${y + band}Z`}
                  />
                );
              })}
            </svg>
          </span>
        );
      })}
    </div>
  );
}

const bat = 'M0 0c3-5 7-6 9-3 1-3 3-4 4-2 1-2 3-1 4 2 2-3 6-2 9 3-3-1-6 0-8 3-1-2-3-2-5 0-2-2-4-2-5 0-2-3-5-4-8-3z';

// [x, y, scale, animation delay in seconds]
const bats = [
  [360, 70, 1.1, 0],
  [395, 48, 0.8, 1.3],
  [530, 90, 0.9, 0.7],
  [320, 110, 0.7, 2.1],
] as const;

// [x, y] of each moontower lamp.
const lamps = [
  [447, 45],
  [493, 45],
  [452, 34],
  [488, 34],
  [470, 30],
] as const;

// Sketched Austin skyline: the Texas Capitol, a moontower with its lamps lit, and a few bats on the drift.
export function AustinSkyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMaxYMax meet" aria-hidden className={className}>
      <g
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-berry/35 dark:stroke-pink/40"
      >
        {/* Capitol: wings, pediment, colonnaded drum, ribbed dome, lantern, Goddess of Liberty */}
        <path d="M128 300v-36h62v36M312 300v-36h-62v36M124 264h196M186 300v-52h68v52M186 248l34-16 34 16" />
        <path
          strokeWidth=".9"
          d="M136 300v-28M146 300v-28M156 300v-28M166 300v-28M176 300v-28M264 300v-28M274 300v-28M284 300v-28M294 300v-28M304 300v-28M196 300v-40M208 300v-40M220 300v-40M232 300v-40M244 300v-40"
        />
        <path d="M184 238h72M188 238v-38M252 238v-38M184 200h72M190 200v-6h60v6M194 194v-16h52v16M194 178h52" />
        <path
          strokeWidth=".9"
          d="M195 238v-34M202 238v-34M209 238v-34M216 238v-34M223 238v-34M230 238v-34M237 238v-34M244 238v-34M201 192v-9M209 192v-9M217 192v-9M225 192v-9M233 192v-9M241 192v-9"
        />
        <path d="M196 178C196 152 207 140 220 137C233 140 244 152 244 178M206 176C207 156 212 145 220 137M234 176C233 156 228 145 220 137M220 137v41" />
        <path strokeWidth="1.2" d="M202 164h4M212 160h3M225 160h3M234 164h4" />
        <path d="M214 137v-14h12v14M213 123h14M217 137v-14M223 137v-14M214 123q6-8 12 0M220 115v-5" />
        <path strokeWidth="1.1" d="M220 110v-8M218 104l2-2 2 2M220 102l3-6M223 96l-1.5-1.5M223 96l1.5-1.5M223 96v-2" />
        <circle cx="220" cy="100.5" r="1.3" className="fill-butter/70" />
        {/* Moontower: lattice mast, crown platform, bell lamps, guy wires */}
        <path d="M463 52V282L470 294L477 282V52M462 300h16M470 294v6" />
        <g strokeWidth=".9">
          {Array.from({ length: 10 }, (_, i) => {
            const y = 52 + i * 23;
            return <path key={y} d={`M463 ${y}H477M463 ${y}L477 ${y + 23}M477 ${y}L463 ${y + 23}`} />;
          })}
        </g>
        <path strokeWidth="1.2" d="M447 52h46l-5-9h-36z M452 43v-4M488 43v-4M470 43v-6" />
        <path
          strokeWidth=".9"
          d="M470 37L447 39M470 37L493 39M470 37L452 28M470 37L488 28M470 37L470 24M470 37L461 46M470 37L479 46"
        />
        {lamps.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            className="fill-butter/80"
            d={`M${x - 4.5} ${y}h9q-1.2-6.5-4.5-6.5T${x - 4.5} ${y}zM${x} ${y - 6.5}v-2.5`}
          />
        ))}
        <path
          strokeWidth=".7"
          strokeOpacity=".6"
          d="M463 110L392 300M477 110L560 300M463 190L420 300M477 190L520 300"
        />
      </g>
      <circle cx="470" cy="34" r="26" className="fill-butter opacity-45 blur-sm" />
      <g className="fill-foreground/45">
        {bats.map(([x, y, scale, delay]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
            <path
              d={bat}
              className="animate-[guide-bat_6s_ease-in-out_infinite]"
              style={{ animationDelay: `${delay}s` }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

// 22 fairy lights scattered across the seasonal band. Colors and the twinkle are in globals.css.
export function TwinkleLights() {
  return (
    <span aria-hidden className="guide-lights pointer-events-none absolute inset-0">
      {Array.from({ length: 22 }, (_, i) => {
        const x = (i * 4.6) % 100;
        return (
          <i
            key={i}
            style={{
              left: `${x}%`,
              // Every fourth light hangs near the bottom edge instead.
              ...((i + 1) % 4 ? { top: `${8 + x * 0.12}%` } : { bottom: '10%' }),
              animationDelay: `${((i * 0.37) % 2.4).toFixed(2)}s`,
            }}
          />
        );
      })}
    </span>
  );
}
