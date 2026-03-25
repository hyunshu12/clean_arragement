type EmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="rounded-xl border-2 border-dashed border-outline-variant/60 bg-surface-container-low px-4 py-8 text-center">
    <h3 className="font-headline text-base font-semibold text-on-surface">{title}</h3>
    <p className="mt-2 text-sm text-on-surface-variant">{description}</p>
  </div>
);
