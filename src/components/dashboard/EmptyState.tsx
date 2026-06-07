type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <section className='rounded-lg border border-dashed border-slate-300 bg-white px-6 py-20 text-center shadow-sm shadow-slate-200/70'>
      <div className='mx-auto flex max-w-md flex-col items-center gap-3'>
        <div className='flex size-12 items-center justify-center rounded-full bg-blue-50 text-xl font-semibold text-blue-600'>
          +
        </div>
        <h2 className='m-0 text-lg font-semibold tracking-normal text-slate-950'>
          {title}
        </h2>
        <p className='text-sm text-slate-500'>{description}</p>
        {actionLabel && onAction ? (
          <button
            type='button'
            className='mt-2 rounded-md bg-slate-950 px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950'
            onClick={onAction}
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </section>
  );
}
