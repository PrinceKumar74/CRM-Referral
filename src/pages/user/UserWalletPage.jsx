import { useState } from "react";
import { IndianRupee } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { WithdrawUpiFlowModal } from "../../components/WithdrawUpiFlowModal";

export function UserWalletPage() {
  const [openWithdraw, setOpenWithdraw] = useState(false);
  const [balance, setBalance] = useState(8920);
  return (
    <>
      <Card className="max-w-xl">
        <p className="text-sm text-slate-500">Available Balance</p>
        <div className="mt-2 flex items-center gap-1 text-3xl font-semibold text-slate-900">
          <IndianRupee size={28} /> {balance.toLocaleString("en-IN")}
        </div>
        <Button className="mt-4" onClick={() => setOpenWithdraw(true)} disabled={balance <= 0}>
          Withdraw via UPI
        </Button>
      </Card>
      <WithdrawUpiFlowModal
        open={openWithdraw}
        onClose={() => setOpenWithdraw(false)}
        redirectTo="/user/dashboard"
        availableBalance={balance}
        onTransfer={(amount) => setBalance((prev) => prev - amount)}
      />
    </>
  );
}
