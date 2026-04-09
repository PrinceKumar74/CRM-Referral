import { Badge } from "./ui/badge";

const statusStyles = {
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
  Verified: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
  Rejected: "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300",
  New: "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",
  Contacted: "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300",
  Converted: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
};

export function StatusBadge({ status }) {
  return <Badge className={statusStyles[status] || ""}>{status}</Badge>;
}
