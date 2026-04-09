import { IndianRupee, Share2, UserCheck, Users } from "lucide-react";
import { Card } from "../components/ui/card";
import { StatsCard } from "../components/StatsCard";
import { Table } from "../components/ui/table";
import { StatusBadge } from "../components/StatusBadge";

const users = [
  {
    name: "Riya Sharma",
    email: "riya@example.com",
    role: "User",
    status: "Verified",
    leads: 48,
    referrals: 16,
    earnings: 12480,
  },
  {
    name: "Aman Verma",
    email: "aman@example.com",
    role: "Admin",
    status: "Pending",
    leads: 72,
    referrals: 21,
    earnings: 20800,
  },
  {
    name: "Pooja Malik",
    email: "pooja@example.com",
    role: "User",
    status: "Rejected",
    leads: 31,
    referrals: 9,
    earnings: 6200,
  },
  {
    name: "Deepak Tyagi",
    email: "deepak@example.com",
    role: "User",
    status: "Verified",
    leads: 54,
    referrals: 24,
    earnings: 18600,
  },
];

export function ManageUsersPage() {
  const totalUsers = users.length;
  const totalVerified = users.filter((user) => user.status === "Verified").length;
  const totalReferrals = users.reduce((sum, user) => sum + user.referrals, 0);
  const totalEarnings = users.reduce((sum, user) => sum + user.earnings, 0);

  const rows = users.map((user) => [
    user.name,
    user.email,
    user.role,
    user.leads,
    user.referrals,
    `₹${user.earnings.toLocaleString("en-IN")}`,
    <StatusBadge key={user.email} status={user.status} />,
  ]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total Users" value={String(totalUsers)} subtext="All registered users" icon={<Users size={18} />} />
        <StatsCard title="Verified KYC" value={String(totalVerified)} subtext="Users with verified KYC" icon={<UserCheck size={18} />} />
        <StatsCard title="Total Referrals" value={String(totalReferrals)} subtext="Platform referral count" icon={<Share2 size={18} />} />
        <StatsCard
          title="Referral Earnings"
          value={`₹${totalEarnings.toLocaleString("en-IN")}`}
          subtext="Total referral payout"
          icon={<IndianRupee size={18} />}
        />
      </div>

      <Card>
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100">User Performance Data</h3>
        <Table
          headers={["Name", "Email", "Role", "Leads", "Referrals", "Earnings", "KYC"]}
          rows={rows}
        />
      </Card>
    </div>
  );
}
