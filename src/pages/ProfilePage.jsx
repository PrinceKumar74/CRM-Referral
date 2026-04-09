import { useState } from "react";
import { AvatarUpload } from "../components/AvatarUpload";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { useAuth } from "../hooks/useAuth.jsx";
import { useToast } from "../hooks/useToast.jsx";

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { pushToast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    avatar: user?.avatar || "",
  });

  const save = () => {
    updateProfile(form);
    pushToast("Profile updated", "success");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Card className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Profile</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Name</label>
            <Input value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Email</label>
            <Input value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Phone</label>
            <Input value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
          </div>
        </div>
        <AvatarUpload
          value={form.avatar}
          onChange={(avatar) => setForm((prev) => ({ ...prev, avatar }))}
          onRemove={() => setForm((prev) => ({ ...prev, avatar: "" }))}
        />
        <Button onClick={save}>Save Changes</Button>
      </Card>
    </div>
  );
}
