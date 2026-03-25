import type { PropsWithChildren } from 'react';

type FieldLabelProps = PropsWithChildren<{
  htmlFor?: string;
  hint?: string;
}>;

export const FieldLabel = ({ htmlFor, hint, children }: FieldLabelProps) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-on-surface-variant">
    <span>{children}</span>
    {hint ? <span className="ml-2 text-xs font-normal text-outline">{hint}</span> : null}
  </label>
);
