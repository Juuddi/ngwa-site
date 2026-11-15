import { cn } from '@/lib/utils';

export function Section({
  children,
  className,
  innerClassName,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('scroll-mt-24', className)}>
      <div className={cn('mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 lg:py-28', innerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex max-w-3xl flex-col gap-5', className)}>
      {eyebrow ? <p className="eyebrow text-berry dark:text-pink">{eyebrow}</p> : null}
      <h2 className="text-5xl leading-[0.98] md:text-6xl">{title}</h2>
      {children ? (
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">{children}</div>
      ) : null}
    </div>
  );
}
