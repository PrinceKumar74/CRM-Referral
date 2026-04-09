import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";

const pageTitles = {
  "/admin/dashboard": "Admin Dashboard",
  "/admin/kyc": "KYC Verification",
  "/admin/subscription": "Subscription",
  "/admin/referrals": "Referral Dashboard",
  "/admin/leads": "Lead Management",
  "/admin/employees": "Employee Management",
  "/admin/manage-users": "Manage Users",
  "/admin/wallet": "Wallet",
  "/admin/profile": "My Profile",
};

export function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const title = useMemo(() => pageTitles[location.pathname] || "Dashboard", [location.pathname]);
  const MotionDiv = motion.div;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="flex">
        <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <main className="flex-1">
          <Navbar
            title={title}
            profilePath="/admin/profile"
            onToggleSidebar={() => setCollapsed((p) => !p)}
            onToggleMobileSidebar={() => setMobileOpen((p) => !p)}
          />
          <AnimatePresence mode="wait">
            <MotionDiv
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="p-4 md:p-6"
            >
              {children}
            </MotionDiv>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
