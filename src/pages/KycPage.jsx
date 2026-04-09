import { useState } from "react";
import { StatusBadge } from "../components/StatusBadge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Modal } from "../components/ui/modal";

export function KycPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Verify Your KYC</h3>
        <div>
          <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Aadhaar Number</label>
          <Input placeholder="XXXX XXXX 1234" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">PAN Number</label>
          <Input placeholder="ABCDE1234F" />
        </div>
        <Button onClick={() => setOpen(true)}>Send OTP</Button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">KYC Status</h3>
        <div className="flex gap-2">
          <StatusBadge status="Pending" />
          <StatusBadge status="Verified" />
          <StatusBadge status="Rejected" />
        </div>
      </Card>
      <Modal open={open} title="OTP Verification" onClose={() => setOpen(false)}>
        <div className="space-y-4">
          <Input placeholder="Enter 6-digit OTP" />
          <Button className="w-full">Verify OTP</Button>
        </div>
      </Modal>
    </div>
  );
}
