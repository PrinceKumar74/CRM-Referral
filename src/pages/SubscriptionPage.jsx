import { Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const plans = [
  { name: "Starter", price: "₹999/mo", active: false, features: ["100 leads", "Basic reports", "Email support"] },
  { name: "Growth", price: "₹2,499/mo", active: true, features: ["1,000 leads", "Smart analytics", "Priority support"] },
  { name: "Scale", price: "₹4,999/mo", active: false, features: ["Unlimited leads", "Team access", "Advanced automation"] },
];

export function SubscriptionPage() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {plans.map((plan) => (
        <Card key={plan.name} className={plan.active ? "ring-2 ring-brand-500" : ""}>
          <p className="text-sm text-slate-500 dark:text-slate-400">{plan.name}</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{plan.price}</h3>
          <ul className="my-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {plan.features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check size={16} />
                {f}
              </li>
            ))}
          </ul>
          <Button variant={plan.active ? "secondary" : "default"} className="w-full">
            {plan.active ? "Active Plan" : "Upgrade"}
          </Button>
        </Card>
      ))}
    </div>
  );
}
