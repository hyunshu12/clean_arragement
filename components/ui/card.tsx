import type { PropsWithChildren, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type CardProps = PropsWithChildren<{
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}>;

export const Card = ({ title, description, action, className, children }: CardProps) => (
  <section
    className={cn(
      'rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-5 shadow-panel',
      className,
    )}
  >
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="font-headline text-lg font-semibold text-on-surface">{title}</h2>
        {description ? <p className="mt-1 text-sm text-on-surface-variant">{description}</p> : null}
      </div>
      {action}
    </div>
    {children}
  </section>
);
