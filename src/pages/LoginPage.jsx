import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";
import { useToast } from "../hooks/useToast.jsx";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { pushToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const submit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      pushToast("Please fill email and password", "error");
      return;
    }
    login({ email, role });
    pushToast("Login successful", "success");
    navigate(role === "admin" ? "/admin/dashboard" : "/user/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-slate-100 px-4 dark:from-slate-950 dark:via-indigo-950/40 dark:to-slate-950">
      <Card className="w-full max-w-md p-6">
        <h1 className="mb-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">Welcome back</h1>
        <p className="mb-5 text-sm text-slate-600 dark:text-slate-300">Sign in to your business dashboard</p>
        <form className="space-y-4" onSubmit={submit}>
          <Input placeholder="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <div>
            <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Role</label>
            <select
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <Button className="w-full" type="submit">
            Login
          </Button>
        </form>
      </Card>
    </div>
  );
}
