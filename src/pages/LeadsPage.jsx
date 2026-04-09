import { useMemo, useState } from "react";
import { StatusBadge } from "../components/StatusBadge";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { leads } from "../utils/data";

export function LeadsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(
    () =>
      leads.filter((lead) => {
        const matchQuery = lead.name.toLowerCase().includes(query.toLowerCase());
        const matchStatus = status === "All" || lead.status === status;
        return matchQuery && matchStatus;
      }),
    [query, status]
  );

  return (
    <Card>
      <div className="mb-4 flex flex-col gap-3 md:flex-row">
        <Input placeholder="Search leads..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <select
          className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>All</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Converted</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300">
              <th className="py-2 text-left">Name</th>
              <th className="py-2 text-left">Phone</th>
              <th className="py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead) => (
              <tr key={lead.phone} className="border-b border-slate-100 dark:border-slate-800">
                <td className="py-3 text-slate-800 dark:text-slate-100">{lead.name}</td>
                <td className="py-3 text-slate-600 dark:text-slate-300">{lead.phone}</td>
                <td className="py-3"><StatusBadge status={lead.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
