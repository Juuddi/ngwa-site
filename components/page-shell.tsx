import { cn } from '@/lib/utils';

export function PageShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12', className)}>{children}</div>;
}
