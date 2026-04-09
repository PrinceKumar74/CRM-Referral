export function EmptyState({ title, desc }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 py-10 text-center">
      <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h4>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
    </div>
  );
}
