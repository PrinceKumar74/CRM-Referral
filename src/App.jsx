import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { ChatWidget } from "./components/ChatWidget";
import { RoleRoute } from "./components/RoleRoute";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { ToastViewport } from "./components/ui/toast";
import { Skeleton } from "./components/ui/skeleton";
import { useAuth, AuthProvider } from "./hooks/useAuth.jsx";
import { ToastProvider } from "./hooks/useToast.jsx";
import { ThemeProvider } from "./hooks/useTheme.jsx";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { UserLayout } from "./layouts/UserLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { EmployeesPage } from "./pages/EmployeesPage";
import { KycPage } from "./pages/KycPage";
import { LeadsPage } from "./pages/LeadsPage";
import { LoginPage } from "./pages/LoginPage";
import { ManageUsersPage } from "./pages/ManageUsersPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ReferralPage } from "./pages/ReferralPage";
import { SubscriptionPage } from "./pages/SubscriptionPage";
import { WalletPage } from "./pages/WalletPage";
import { UserDashboardPage } from "./pages/user/UserDashboardPage";
import { UserLeadsPage } from "./pages/user/UserLeadsPage";
import { UserProfilePage } from "./pages/user/UserProfilePage";
import { UserReferralsPage } from "./pages/user/UserReferralsPage";
import { UserWalletPage } from "./pages/user/UserWalletPage";

function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "admin" ? "/admin/dashboard" : "/user/dashboard"} replace />;
}

function AdminShell() {
  return (
    <DashboardLayout>
      <Outlet />
      <ChatWidget />
      <WhatsAppButton />
    </DashboardLayout>
  );
}

function UserShell() {
  return (
    <UserLayout>
      <Outlet />
      <ChatWidget />
      <WhatsAppButton />
    </UserLayout>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<LoginPage />} />

            <Route element={<RoleRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<AdminShell />}>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="kyc" element={<KycPage />} />
                <Route path="subscription" element={<SubscriptionPage />} />
                <Route path="referrals" element={<ReferralPage />} />
                <Route path="leads" element={<LeadsPage />} />
                <Route path="employees" element={<EmployeesPage />} />
                <Route path="manage-users" element={<ManageUsersPage />} />
                <Route path="wallet" element={<WalletPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route
                  path="loading"
                  element={
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <Skeleton className="h-28" />
                      <Skeleton className="h-28" />
                      <Skeleton className="h-28" />
                    </div>
                  }
                />
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
              </Route>
            </Route>

            <Route element={<RoleRoute allowedRoles={["user"]} />}>
              <Route path="/user" element={<UserShell />}>
                <Route path="dashboard" element={<UserDashboardPage />} />
                <Route path="leads" element={<UserLeadsPage />} />
                <Route path="referrals" element={<UserReferralsPage />} />
                <Route path="wallet" element={<UserWalletPage />} />
                <Route path="profile" element={<UserProfilePage />} />
                <Route path="*" element={<Navigate to="/user/dashboard" replace />} />
              </Route>
            </Route>

            <Route path="*" element={<RootRedirect />} />
          </Routes>
          <ToastViewport />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
