import { Activity, IndianRupee, Users } from "lucide-react";
import { Card } from "../components/ui/card";
import { StatsCard } from "../components/StatsCard";
import { dashboardStats, recentActivity } from "../utils/data";

const icons = [<IndianRupee size={18} />, <Users size={18} />, <Activity size={18} />];

export function DashboardPage() {
  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {dashboardStats.map((stat, idx) => (
          <StatsCard key={stat.title} {...stat} icon={icons[idx]} />
        ))}
      </section>
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100">Revenue vs Leads</h3>
          <div className="h-56 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-500/10 dark:to-indigo-500/10 p-4">
            <div className="flex h-full items-end gap-2">
              {[50, 70, 40, 85, 62, 90, 78].map((h, idx) => (
                <div key={idx} className="flex-1 rounded-md bg-brand-gradient" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100">Recent Activity</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {recentActivity.map((item) => (
              <li key={item} className="rounded-xl bg-slate-100/70 dark:bg-slate-800/60 p-3">
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
