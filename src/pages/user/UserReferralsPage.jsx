import { Copy } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { useToast } from "../../hooks/useToast.jsx";

export function UserReferralsPage() {
  const { pushToast } = useToast();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card>
        <p className="text-sm text-slate-500">Referral Link</p>
        <div className="mt-3 flex gap-2">
          <input
            readOnly
            value="https://bagpat.app/ref/user987"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
          />
          <Button onClick={() => pushToast("Referral link copied!", "success")}>
            <Copy size={16} />
          </Button>
        </div>
      </Card>
      <Card>
        <p className="text-sm text-slate-500">Total Referral Earnings</p>
        <h3 className="mt-2 text-3xl font-semibold text-slate-900">₹12,480</h3>
      </Card>
    </div>
  );
}
