import { useState } from "react";
import { IndianRupee } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Table } from "../components/ui/table";
import { WithdrawUpiFlowModal } from "../components/WithdrawUpiFlowModal";
import { transactions } from "../utils/data";

export function WalletPage() {
  const [openWithdraw, setOpenWithdraw] = useState(false);
  const [balance, setBalance] = useState(26740);
  const rows = transactions.map((t) => [t.type, t.date, t.amount]);
  return (
    <div className="space-y-4">
      <Card className="bg-brand-gradient text-white">
        <p className="text-sm text-white/80">Current Balance</p>
        <div className="mt-2 flex items-center gap-1 text-3xl font-semibold">
          <IndianRupee size={28} /> {balance.toLocaleString("en-IN")}
        </div>
        <Button variant="secondary" className="mt-4" onClick={() => setOpenWithdraw(true)} disabled={balance <= 0}>
          Withdraw via UPI
        </Button>
      </Card>
      <Table headers={["Type", "Date", "Amount"]} rows={rows} />
      <WithdrawUpiFlowModal
        open={openWithdraw}
        onClose={() => setOpenWithdraw(false)}
        redirectTo="/admin/dashboard"
        availableBalance={balance}
        onTransfer={(amount) => setBalance((prev) => prev - amount)}
      />
    </div>
  );
}
