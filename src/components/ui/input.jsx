import { cn } from "../../lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/60 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm outline-none backdrop-blur focus:ring-2 focus:ring-brand-500/40",
        className
      )}
      {...props}
    />
  );
}
