import { cn } from "../../lib/utils";

export function Card({ className, children }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/70 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/70 p-4 shadow-premium backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}
