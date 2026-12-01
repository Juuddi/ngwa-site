import { StarIcon } from 'lucide-react';
import Image from 'next/image';
import { handwriting } from '@/components/journal-entry';
import { cn } from '@/lib/utils';

// Text and offsets are in container units so the whole spread scales as one drawing.
function Snapshot({
  src,
  label,
  className,
  tilt,
  mono,
}: {
  src: string;
  label?: string;
  className?: string;
  tilt: string;
  mono?: boolean;
}) {
  return (
    <figure
      style={{ rotate: tilt }}
      className={cn('absolute flex flex-col bg-white p-[1.2cqw] shadow-[0_6px_14px_-8px_rgb(43_37_32/0.6)]', className)}
    >
      <span className="relative block flex-1 overflow-hidden">
        <Image src={src} alt="" fill sizes="10rem" className={cn('object-cover', mono && 'grayscale')} />
      </span>
      {label ? <figcaption className="pt-[0.6cqw] text-[2.4cqw] leading-none text-charcoal">{label}</figcaption> : null}
    </figure>
  );
}

// An open scrapbook: snapshots, a little in/out list, and notes to self. Decorative; the copy beside it says the same.
export function Scrapbook({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('@container', className)}>
      <div
        className={cn(
          'relative grid aspect-[3/2] -rotate-2 grid-cols-2 rounded-[3cqw] border-[2cqw] border-[#5a3b2c] bg-[#5a3b2c] text-charcoal shadow-[0_30px_50px_-28px_rgb(43_37_32/0.8)]',
          handwriting.className
        )}
      >
        {/* Left page. */}
        <div className="relative overflow-hidden rounded-l-[1.5cqw] bg-[#fbf6ec] bg-[radial-gradient(rgb(43_37_32/0.08)_1px,transparent_1px)] bg-[size:3cqw_3cqw]">
          <Snapshot src="/photos/alumni-01.jpg" mono tilt="-2deg" className="top-[4%] left-[4%] h-[27%] w-[26%]" />
          <Snapshot src="/photos/alumni-09.jpg" mono tilt="1deg" className="top-[35%] left-[5%] h-[27%] w-[26%]" />
          <Snapshot src="/photos/alumni-06.jpg" mono tilt="-1deg" className="top-[66%] left-[4%] h-[27%] w-[26%]" />
          <div className="absolute top-[6%] left-[38%] flex flex-col gap-[0.5cqw] text-[2.6cqw] leading-tight">
            <span className="text-berry underline">in</span>
            <span>+ being kind to strangers</span>
            <span>+ making new friends</span>
            <span className="mt-[2cqw] text-berry underline">out</span>
            <span className="line-through decoration-berry">running</span>
            <span className="line-through decoration-berry">overthinking</span>
          </div>
          <p
            style={{ rotate: '-3deg' }}
            className="absolute right-[8%] bottom-[8%] w-[34%] bg-butter p-[1.4cqw] text-[2.3cqw] leading-tight shadow-sm"
          >
            note to self: walk next wednesday ♡
          </p>
          <StarIcon className="absolute top-[8%] right-[8%] size-[3cqw] fill-pink text-pink" />
          <StarIcon className="absolute bottom-[10%] left-[38%] size-[3.5cqw] fill-[#d9a520] text-[#d9a520]" />
        </div>
        {/* Right page. */}
        <div className="relative overflow-hidden rounded-r-[1.5cqw] border-l border-charcoal/15 bg-[#fbf6ec] bg-[radial-gradient(rgb(43_37_32/0.08)_1px,transparent_1px)] bg-[size:3cqw_3cqw]">
          <Snapshot
            src="/photos/story-2022-first-walk.jpg"
            label="the first walk"
            tilt="-4deg"
            className="top-[6%] left-[8%] h-[46%] w-[50%]"
          />
          <span style={{ rotate: '-8deg' }} className="absolute top-[3%] left-[22%] h-[5%] w-[18%] bg-pink/40" />
          <Snapshot
            src="/photos/alumni-03.jpg"
            label="new friends!"
            tilt="5deg"
            className="top-[24%] right-[6%] h-[40%] w-[38%]"
          />
          <p
            style={{ rotate: '-2deg' }}
            className="absolute bottom-[7%] left-[8%] w-[58%] border-t-[0.4cqw] border-pink/60 bg-white p-[1.4cqw] text-[2.3cqw] leading-tight text-berry shadow-sm"
          >
            you deserve quality friends. you are capable. you belong here ♡
          </p>
          <StarIcon className="absolute top-[6%] right-[8%] size-[3cqw] fill-pink/60 text-pink/60" />
        </div>
      </div>
    </div>
  );
}
