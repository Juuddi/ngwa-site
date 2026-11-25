import { cn } from '@/lib/utils';

export type Stat = { value: string | null; label: string };

// Big numbers in a row, 2×2 on mobile. A stat whose value is still null (not confirmed by NGWA yet) is left
// out, so a placeholder can never ship.
export function StatBar({ stats, className }: { stats: readonly Stat[]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-2 gap-x-6 gap-y-10 lg:flex lg:justify-between', className)}>
      {stats
        .filter(stat => stat.value)
        .map(stat => (
          <div key={stat.label} className="flex flex-col-reverse gap-2">
            <dt className="eyebrow opacity-70">{stat.label}</dt>
            <dd className="font-heading text-5xl leading-none md:text-7xl">{stat.value}</dd>
          </div>
        ))}
    </dl>
  );
}
