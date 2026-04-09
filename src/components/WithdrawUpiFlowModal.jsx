import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "./ui/modal";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useToast } from "../hooks/useToast.jsx";

const upiRegex = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/;

function formatInr(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function WithdrawUpiFlowModal({ open, onClose, redirectTo, availableBalance = 0, onTransfer }) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [step, setStep] = useState(1);
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [verified, setVerified] = useState(false);
  const [isTransferring, setIsTransferring] = useState(false);
  const [remainingBalance, setRemainingBalance] = useState(availableBalance);

  const resetFlow = useCallback(() => {
    setStep(1);
    setUpiId("");
    setAmount("");
    setVerified(false);
    setIsTransferring(false);
    setRemainingBalance(availableBalance);
  }, [availableBalance]);

  const closeAndReset = useCallback(() => {
    resetFlow();
    onClose();
  }, [onClose, resetFlow]);

  const verifyUpi = () => {
    if (!upiRegex.test(upiId.trim())) {
      pushToast("Valid UPI ID dalo. Example: name@okaxis", "error");
      return;
    }
    setVerified(true);
    setStep(2);
    pushToast("UPI ID verified", "success");
  };

  const transferAmount = () => {
    const amountNumber = Number(amount);
    if (!amount || Number.isNaN(amountNumber) || amountNumber <= 0) {
      pushToast("Please enter valid amount", "error");
      return;
    }
    if (amountNumber > availableBalance) {
      pushToast(`Insufficient balance. Available: ${formatInr(availableBalance)}`, "error");
      return;
    }
    setIsTransferring(true);
    setTimeout(() => {
      const nextBalance = availableBalance - amountNumber;
      setRemainingBalance(nextBalance);
      if (onTransfer) onTransfer(amountNumber);
      setIsTransferring(false);
      setStep(3);
      pushToast("Transfer request submitted", "success");
    }, 900);
  };

  useEffect(() => {
    if (step !== 3) return undefined;
    const timer = setTimeout(() => {
      closeAndReset();
      navigate(redirectTo);
    }, 2200);
    return () => clearTimeout(timer);
  }, [step, closeAndReset, navigate, redirectTo]);

  return (
    <Modal open={open} title="Withdraw via UPI" onClose={closeAndReset}>
      {step === 1 ? (
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Enter UPI ID</label>
            <Input
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@okaxis"
            />
          </div>
          <Button className="w-full" onClick={verifyUpi}>
            Verify
          </Button>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-4">
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-300">
            UPI verified: <span className="font-medium">{upiId}</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Available balance: <span className="font-medium">{formatInr(availableBalance)}</span>
          </p>
          <div>
            <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Enter Amount (₹)</label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1000"
            />
          </div>
          <Button className="w-full" onClick={transferAmount} disabled={!verified || isTransferring}>
            {isTransferring ? "Processing..." : "Transfer"}
          </Button>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-4 text-center">
          <div className="rounded-xl bg-brand-50 dark:bg-brand-500/10 px-4 py-3 text-sm text-brand-700 dark:text-brand-300">
            Successful! Under 24 hour transfer your amount.
          </div>
          <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 text-sm text-slate-700 dark:text-slate-200">
            Remaining amount: <span className="font-semibold">{formatInr(remainingBalance)}</span>
          </div>
          <Button
            className="w-full"
            onClick={() => {
              closeAndReset();
              navigate(redirectTo);
            }}
          >
            Go to Home
          </Button>
        </div>
      ) : null}
    </Modal>
  );
}
