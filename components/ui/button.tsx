'use client';

import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
};

const variantClassName: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-gradient-to-r from-primary to-primary-container text-on-primary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/20',
  secondary: 'bg-surface-container-high text-on-surface ring-1 ring-black/5 hover:bg-surface-dim',
  ghost: 'bg-transparent text-on-surface-variant hover:bg-surface-container-high',
  danger: 'bg-error text-on-error hover:bg-red-700',
};

export const Button = ({ className, variant = 'primary', type = 'button', ...props }: ButtonProps) => (
  <button
    type={type}
    className={cn(
      'inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
      variantClassName[variant],
      className,
    )}
    {...props}
  />
);
