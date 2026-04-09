import { AnimatePresence, motion } from "framer-motion";
import { useToast } from "../../hooks/useToast.jsx";

export function ToastViewport() {
  const { toasts } = useToast();
  const MotionDiv = motion.div;
  const styles = {
    info: "border-slate-200 dark:border-slate-700",
    success: "border-emerald-200 dark:border-emerald-500/50",
    error: "border-rose-200 dark:border-rose-500/50",
  };
  return (
    <div className="fixed right-4 top-4 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <MotionDiv
            key={toast.id}
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 30, opacity: 0 }}
            className={`rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm shadow-premium ${styles[toast.type] || styles.info}`}
          >
            {toast.message}
          </MotionDiv>
        ))}
      </AnimatePresence>
    </div>
  );
}
