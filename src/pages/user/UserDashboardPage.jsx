import { Card } from "../../components/ui/card";

const cards = [
  { title: "Total Leads", value: "284" },
  { title: "Total Earnings", value: "₹23,400" },
  { title: "Active Subscription", value: "Growth Plan" },
  { title: "Referral Count", value: "42" },
];

export function UserDashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {cards.map((card) => (
        <Card key={card.title} className="p-6">
          <p className="text-sm text-slate-500">{card.title}</p>
          <h3 className="mt-3 text-3xl font-semibold text-slate-900">{card.value}</h3>
        </Card>
      ))}
    </div>
  );
}
