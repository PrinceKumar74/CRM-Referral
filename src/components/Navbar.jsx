import { LogOut, Menu, Moon, Sun, UserCircle2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { useTheme } from "../hooks/useTheme.jsx";
import { NotificationDropdown } from "./NotificationDropdown";
import { useAuth } from "../hooks/useAuth.jsx";

export function Navbar({ onToggleSidebar, onToggleMobileSidebar, title, profilePath = "/admin/profile" }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const doLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <button className="md:hidden rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onToggleMobileSidebar}>
            <Menu size={18} />
          </button>
          <button className="hidden md:block rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onToggleSidebar}>
            <Menu size={18} />
          </button>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
          <NotificationDropdown />
          <div className="relative">
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="h-9 w-9 overflow-hidden rounded-full bg-brand-gradient text-white"
            >
              {user?.avatar ? (
                <img src={user.avatar} alt="avatar" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs font-semibold">{(user?.name || "U").slice(0, 1)}</span>
              )}
            </button>
            {open ? (
              <div className="absolute right-0 z-50 mt-2 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1 shadow-premium">
                <Link to={profilePath} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                  <UserCircle2 size={15} />
                  Profile
                </Link>
                <button
                  onClick={doLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
