import { useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "./ui/button";

const initialItems = [
  { id: 1, title: "Subscription expires in 3 days", read: false },
  { id: 2, title: "Referral bonus of ₹800 credited", read: false },
  { id: 3, title: "KYC status updated to Verified", read: true },
];

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(initialItems);
  const unread = items.filter((item) => !item.read).length;

  return (
    <div className="relative">
      <Button variant="ghost" size="sm" onClick={() => setOpen((prev) => !prev)} className="relative">
        <Bell size={16} />
        {unread > 0 ? (
          <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 text-[10px] text-white">{unread}</span>
        ) : null}
      </Button>
      {open ? (
        <div className="absolute right-0 z-50 mt-2 w-80 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-premium">
          <p className="px-2 pb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">Notifications</p>
          <div className="space-y-1">
            {items.map((item) => (
              <div key={item.id} className="rounded-xl px-2 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-slate-700 dark:text-slate-200">{item.title}</p>
                  {!item.read ? (
                    <button
                      className="text-xs text-brand-600 dark:text-brand-300"
                      onClick={() => setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, read: true } : x)))}
                    >
                      Mark read
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
