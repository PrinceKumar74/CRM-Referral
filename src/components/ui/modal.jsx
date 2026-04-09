import { AnimatePresence, motion } from "framer-motion";

export function Modal({ open, title, onClose, children }) {
  const MotionDiv = motion.div;
  return (
    <AnimatePresence>
      {open && (
        <MotionDiv
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <MotionDiv
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
            {children}
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
}
