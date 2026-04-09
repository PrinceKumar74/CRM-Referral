import { Copy } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Table } from "../components/ui/table";
import { useToast } from "../hooks/useToast.jsx";
import { referrals } from "../utils/data";

export function ReferralPage() {
  const { pushToast } = useToast();
  const rows = referrals.map((r) => [r.name, r.joined, r.earning]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Referral Link</p>
          <div className="mt-3 flex gap-2">
            <input
              readOnly
              value="https://bagpat.app/ref/aman123"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900"
            />
            <Button onClick={() => pushToast("Referral link copied!")}>
              <Copy size={16} />
            </Button>
          </div>
        </Card>
        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Earnings</p>
          <h3 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-100">₹1,35,240</h3>
        </Card>
      </div>
      {rows.length ? <Table headers={["Name", "Joined On", "Earnings"]} rows={rows} /> : <EmptyState title="No referrals yet" desc="Share your referral link to start earning." />}
    </div>
  );
}
