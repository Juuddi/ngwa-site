import { cn } from '@/lib/utils';

type Shape = 'arch' | 'soft';

// Stand-in for member photography until the images come over from WordPress. Swap the inner element for a
// next/image <Image fill /> and keep the frame: `arch` is the cathedral-arch crop, `soft` the 24px corners.
export function PhotoSlot({ label, shape = 'soft', className }: { label: string; shape?: Shape; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={cn(
        'relative flex items-end overflow-hidden bg-clay p-5',
        shape === 'arch' ? 'rounded-t-full rounded-b-md' : 'rounded-3xl',
        className
      )}
    >
      {/* Soft sun and horizon so the placeholder reads as a photo frame, not an empty box. */}
      <div
        aria-hidden
        className="absolute top-[18%] left-1/2 size-1/3 -translate-x-1/2 rounded-full bg-pink/35 blur-2xl"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-berry/25 to-transparent" />
      <span className="eyebrow relative text-charcoal/60">{label}</span>
    </div>
  );
}
