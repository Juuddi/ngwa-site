import { Caveat } from 'next/font/google';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const caveat = Caveat({ weight: ['400', '700'], subsets: ['latin'], display: 'swap' });

// Sizes are in container units (1cqw = 1% of the book's width), taken from Maddie's 360px draft, so the whole spread
// scales as one drawing.
const page =
  'relative h-[63.9cqw] w-1/2 overflow-hidden bg-[#fbf6ec] bg-[radial-gradient(#e3d6c1_0.22cqw,transparent_0.25cqw)] bg-[size:3.06cqw_3.06cqw]';

function Star({ char = '★', className }: { char?: string; className: string }) {
  return <span className={cn('absolute leading-none', className)}>{char}</span>;
}

// A taped polaroid with a handwritten caption.
function Polaroid({
  src,
  label,
  tape,
  className,
}: {
  src: string;
  label: string;
  tape: 'pink' | 'sage';
  className: string;
}) {
  return (
    <figure
      className={cn(
        'absolute bg-white px-[1.39cqw] pt-[1.39cqw] pb-[5cqw] shadow-[0_0.8cqw_2cqw_rgb(0_0_0/0.2)]',
        className
      )}
    >
      <span
        className={cn(
          'absolute -top-[1.39cqw] left-1/2 z-10 -ml-[4.72cqw] h-[3.06cqw] w-[9.44cqw] opacity-85',
          tape === 'pink'
            ? '-rotate-8 bg-[repeating-linear-gradient(45deg,#e8c9cf_0_1.1cqw,#f3dde1_1.1cqw_2.2cqw)]'
            : 'rotate-10 bg-[#cfd8bf]'
        )}
      />
      <span className="relative block aspect-square">
        <Image src={src} alt="" fill sizes="8rem" className="object-cover" />
      </span>
      <figcaption className="absolute inset-x-0 bottom-[0.28cqw] text-center text-[3.33cqw] leading-none">
        {label}
      </figcaption>
    </figure>
  );
}

// An open scrapbook: a photo-booth strip, an in/out list, a note to self, taped polaroids and an affirmation card.
// Decorative; the copy beside it says the same.
export function Scrapbook({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('@container drop-shadow-[0_18px_22px_rgb(43_37_32/0.22)]', className)}>
      <div className={cn('flex -rotate-3 rounded-[2.78cqw] bg-[#6b4a3c] p-[1.94cqw] text-[#3a2e2a]', caveat.className)}>
        {/* Left page. */}
        <div className={cn(page, 'rounded-l-[1.39cqw] shadow-[inset_-3.9cqw_0_4.4cqw_-3.3cqw_rgb(0_0_0/0.28)]')}>
          <div className="absolute top-[2.78cqw] left-[2.5cqw] flex w-[12.78cqw] -rotate-3 flex-col gap-[0.83cqw] bg-white p-[0.83cqw] shadow-[0_0.6cqw_1.4cqw_rgb(0_0_0/0.18)]">
            {[1, 2, 3].map(n => (
              <span key={n} className="relative block h-[12.78cqw]">
                <Image
                  src={`/photos/scrapbook-booth-${n}.jpg`}
                  alt=""
                  fill
                  sizes="4rem"
                  className="object-cover contrast-105 grayscale"
                />
              </span>
            ))}
          </div>
          <div className="absolute top-[2.78cqw] right-[2.22cqw] left-[17.78cqw] text-[3.89cqw] leading-[1.05]">
            <p className="mb-[0.56cqw] text-[4.72cqw] font-bold text-[#8c3f3f] underline decoration-[#d9a441] underline-offset-2">
              in
            </p>
            <ul className="flex flex-col gap-px">
              <li>
                <span className="font-bold text-[#9aa585]">+ </span>being kind to strangers
              </li>
              <li>
                <span className="font-bold text-[#9aa585]">+ </span>making new friends
              </li>
            </ul>
            <p className="mt-[1.67cqw] mb-[0.56cqw] text-[4.72cqw] font-bold text-[#6b4a3c] underline decoration-[#d9a441] underline-offset-2">
              out
            </p>
            <ul className="flex flex-col gap-px opacity-85">
              {['running', 'overthinking'].map(item => (
                <li key={item}>
                  <span className="text-[#c7848a]">– </span>
                  <span className="line-through decoration-[#c7848a] decoration-[1.5px]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="absolute right-[2.22cqw] bottom-[3.33cqw] w-[23.9cqw] rotate-4 bg-[#f7e3a3] px-[1.94cqw] py-[1.67cqw] text-[3.61cqw] leading-[1.05] text-[#5a4636] shadow-[0_0.8cqw_1.7cqw_rgb(0_0_0/0.15)]">
            note to self:
            <br />
            walk next wednesday ♡
          </p>
          <Star className="top-[50cqw] left-[8.33cqw] text-[4.17cqw] text-[#d9a441]" />
          <Star className="top-[8.33cqw] left-[41.67cqw] text-[3.33cqw] text-[#c7848a]" />
          <Star char="✦" className="top-[55.56cqw] left-[5.56cqw] text-[3.33cqw] text-[#9aa585]" />
        </div>

        {/* Right page. */}
        <div className={cn(page, 'rounded-r-[1.39cqw] shadow-[inset_3.9cqw_0_4.4cqw_-3.3cqw_rgb(0_0_0/0.28)]')}>
          <Polaroid
            src="/photos/scrapbook-first-walk.jpg"
            label="the first walk ♡"
            tape="pink"
            className="top-[3.33cqw] left-[2.78cqw] w-[25.56cqw] -rotate-5"
          />
          <Polaroid
            src="/photos/scrapbook-new-friends.jpg"
            label="new friends!"
            tape="sage"
            className="top-[17.78cqw] right-[4.44cqw] w-[20.56cqw] rotate-6"
          />
          <p className="absolute bottom-[2.78cqw] left-[2.78cqw] flex w-[27.2cqw] -rotate-3 flex-col gap-[0.56cqw] border-t-[0.83cqw] border-[#e8c9cf] bg-[#fffdf6] px-[1.94cqw] pt-[1.67cqw] pb-[1.94cqw] text-[3.47cqw] leading-[1.05] shadow-[0_0.6cqw_1.4cqw_rgb(0_0_0/0.14)] [clip-path:polygon(0_0,100%_0,100%_92%,94%_100%,86%_93%,76%_100%,66%_94%,56%_100%,46%_93%,36%_100%,26%_94%,16%_100%,8%_93%,0_100%)]">
            <span className="font-bold text-[#8c3f3f]">you deserve quality friends.</span>
            <span>you are capable.</span>
            <span>you belong here ♡</span>
          </p>
          <Star className="top-[13.33cqw] right-[19.44cqw] text-[4.17cqw] text-[#d9a441]" />
          <Star className="top-[5.56cqw] right-[5.56cqw] text-[3.33cqw] text-[#c7848a]" />
          <Star char="✦" className="top-[32.78cqw] left-[30.56cqw] text-[4.17cqw] text-[#9aa585]" />
        </div>
      </div>
    </div>
  );
}
