import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils';

type BadgeProps = PropsWithChildren<{
  tone?: 'default' | 'success' | 'warning' | 'danger';
  className?: string;
}>;

const toneClassName: Record<NonNullable<BadgeProps['tone']>, string> = {
  default: 'bg-surface-container text-on-surface-variant',
  success: 'bg-secondary-container text-on-secondary-fixed-variant',
  warning: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  danger: 'bg-error-container text-on-error-container',
};

export const Badge = ({ tone = 'default', className, children }: BadgeProps) => (
  <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-medium', toneClassName[tone], className)}>
    {children}
  </span>
);
