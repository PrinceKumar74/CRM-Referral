import { motion } from "framer-motion";
import { Card } from "./ui/card";

export function StatsCard({ title, value, subtext, icon }) {
  const MotionDiv = motion.div;
  return (
    <MotionDiv whileHover={{ y: -4 }}>
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{value}</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtext}</p>
          </div>
          <div className="rounded-xl bg-brand-50 p-2 text-brand-600 dark:bg-brand-500/20">{icon}</div>
        </div>
      </Card>
    </MotionDiv>
  );
}
