import { Link, NavLink } from "react-router-dom";
import { LayoutDashboard, ShieldCheck, CreditCard, Share2, Users, UserCog, Wallet, UserCircle2 } from "lucide-react";
import { cn } from "../lib/utils";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/kyc", label: "KYC", icon: ShieldCheck },
  { to: "/admin/subscription", label: "Subscription", icon: CreditCard },
  { to: "/admin/referrals", label: "Referrals", icon: Share2 },
  { to: "/admin/leads", label: "Leads", icon: Users },
  { to: "/admin/employees", label: "Employees", icon: UserCog },
  { to: "/admin/manage-users", label: "Manage Users", icon: Users },
  { to: "/admin/wallet", label: "Wallet", icon: Wallet },
  { to: "/admin/profile", label: "Profile", icon: UserCircle2 },
];

export function Sidebar({ collapsed, mobileOpen, onClose }) {
  return (
    <>
      <aside
        className={cn(
          "hidden md:block border-r border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 backdrop-blur transition-all",
          collapsed ? "w-20" : "w-64"
        )}
      >
        <SidebarContent collapsed={collapsed} links={navItems} />
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-slate-950/40" onClick={onClose}>
          <aside
            className="h-full w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent collapsed={false} links={navItems} />
          </aside>
        </div>
      )}
    </>
  );
}

function SidebarContent({ collapsed, links }) {
  return (
    <div className="h-screen p-3">
      <Link to="/" className="mb-6 flex items-center gap-2 rounded-xl bg-brand-gradient px-3 py-2 text-white">
        <span className="font-semibold">{collapsed ? "BM" : "Bagpat Manager"}</span>
      </Link>
      <nav className="space-y-1">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-brand-50 text-brand-600 dark:bg-brand-500/20 dark:text-brand-300"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )
            }
          >
            <item.icon size={18} />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
