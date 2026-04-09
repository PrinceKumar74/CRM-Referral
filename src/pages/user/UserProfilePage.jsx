import { useState } from "react";
import { AvatarUpload } from "../../components/AvatarUpload";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { useAuth } from "../../hooks/useAuth.jsx";
import { useToast } from "../../hooks/useToast.jsx";

export function UserProfilePage() {
  const { user, updateProfile, logout } = useAuth();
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
    <Card className="max-w-2xl space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">Profile</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} placeholder="Name" />
        <Input value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} placeholder="Email" />
        <Input value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} placeholder="Phone" />
      </div>
      <AvatarUpload
        value={form.avatar}
        onChange={(avatar) => setForm((prev) => ({ ...prev, avatar }))}
        onRemove={() => setForm((prev) => ({ ...prev, avatar: "" }))}
      />
      <div className="flex gap-2">
        <Button onClick={save}>Save Profile</Button>
        <Button variant="secondary" onClick={logout}>Logout</Button>
      </div>
    </Card>
  );
}
