import { useState } from "react";
import { StatsCard } from "../components/StatsCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Modal } from "../components/ui/modal";
import { UserPlus, TrendingUp, Target } from "lucide-react";

export function EmployeesPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>
          <UserPlus size={16} className="mr-2" />
          Add Employee
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatsCard title="Top Performer" value="Riya Sharma" subtext="42 conversions this month" icon={<TrendingUp size={18} />} />
        <StatsCard title="Average Closure" value="28%" subtext="Across all team members" icon={<Target size={18} />} />
        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Team Strength</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">14 Employees</h3>
        </Card>
      </div>
      <Modal open={open} title="Add Employee" onClose={() => setOpen(false)}>
        <div className="space-y-3">
          <Input placeholder="Employee Name" />
          <Input placeholder="Phone Number" />
          <select className="w-full rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900">
            <option>Sales Executive</option>
            <option>Team Lead</option>
            <option>Operations</option>
          </select>
          <Button className="w-full">Save Employee</Button>
        </div>
      </Modal>
    </div>
  );
}
