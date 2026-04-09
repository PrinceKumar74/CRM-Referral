import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Home, UserCircle2, Users, Wallet } from "lucide-react";
import { NotificationDropdown } from "../components/NotificationDropdown";
import { useAuth } from "../hooks/useAuth.jsx";

const navItems = [
  { to: "/user/dashboard", label: "Dashboard", icon: Home },
  { to: "/user/leads", label: "Leads", icon: Users },
  { to: "/user/referrals", label: "Referrals", icon: Users },
  { to: "/user/wallet", label: "Wallet", icon: Wallet },
  { to: "/user/profile", label: "Profile", icon: UserCircle2 },
];

const pageTitles = {
  "/user/dashboard": "User Dashboard",
  "/user/leads": "My Leads",
  "/user/referrals": "My Referrals",
  "/user/wallet": "My Wallet",
  "/user/profile": "My Profile",
};

export function UserLayout({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  const MotionDiv = motion.div;
  const title = pageTitles[location.pathname] || "User Panel";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
            <p className="text-xs text-slate-500">Simple and focused user panel</p>
          </div>
          <div className="flex items-center gap-2">
            <NotificationDropdown />
            <Link to="/user/profile" className="h-9 w-9 overflow-hidden rounded-full bg-brand-gradient text-white">
              {user?.avatar ? <img src={user.avatar} alt="avatar" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-xs font-semibold">{(user?.name || "U").slice(0, 1)}</span>}
            </Link>
          </div>
        </div>
      </header>

      <nav className="mx-auto mt-4 flex max-w-6xl flex-wrap gap-2 px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm transition-colors ${
                isActive ? "bg-brand-500 text-white" : "bg-white text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main className="mx-auto max-w-6xl p-4">
        <AnimatePresence mode="wait">
          <MotionDiv
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            {children}
          </MotionDiv>
        </AnimatePresence>
      </main>
    </div>
  );
}
