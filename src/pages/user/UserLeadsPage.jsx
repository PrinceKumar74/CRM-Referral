import { Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { StatusBadge } from "../../components/StatusBadge";

const leads = [
  { name: "Sandeep Kumar", phone: "+91 98xxxx4501", status: "New" },
  { name: "Neha Singh", phone: "+91 87xxxx7821", status: "Contacted" },
  { name: "Arif Malik", phone: "+91 78xxxx2103", status: "Converted" },
];

export function UserLeadsPage() {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">Leads</h3>
        <Button size="sm">
          <Plus size={14} className="mr-2" />
          Add Lead
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="py-2">Name</th>
              <th className="py-2">Phone</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.phone} className="border-b border-slate-100">
                <td className="py-3 text-slate-800">{lead.name}</td>
                <td className="py-3 text-slate-600">{lead.phone}</td>
                <td className="py-3">
                  <StatusBadge status={lead.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
