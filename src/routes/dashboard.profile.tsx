import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/dashboard/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { profile, refreshProfile, user } = useAuth();
  const [form, setForm] = useState({ full_name: "", bio: "", skills: "", portfolio_url: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || "",
        bio: profile.bio || "",
        skills: (profile.skills || []).join(", "),
        portfolio_url: profile.portfolio_url || "",
      });
    }
  }, [profile]);

  const save = async () => {
    if (!user) return;
    setSaving(true);
    const skills = form.skills.split(",").map((s) => s.trim()).filter(Boolean);
    const { error } = await supabase.from("profiles").update({
      full_name: form.full_name.slice(0, 100),
      bio: form.bio.slice(0, 500),
      skills,
      portfolio_url: form.portfolio_url.slice(0, 300),
    }).eq("id", user.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    await refreshProfile();
    toast.success("Profile updated");
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-muted-foreground">Your public information</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">Profile</h1>
      </header>

      <div className="rounded-2xl bg-paper p-6 shadow-card md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="full_name">Full name</Label>
            <Input id="full_name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="mt-1.5" />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="bio">Short bio</Label>
            <Textarea id="bio" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="mt-1.5" placeholder="A line or two on what you make and who for." />
          </div>
          <div>
            <Label htmlFor="skills">Skills <span className="text-muted-foreground">(comma-separated)</span></Label>
            <Input id="skills" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="portfolio_url">Portfolio URL</Label>
            <Input id="portfolio_url" type="url" value={form.portfolio_url} onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })} className="mt-1.5" placeholder="https://" />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={save} disabled={saving} className="rounded-full px-6">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save changes
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-paper/50 p-5 text-sm text-muted-foreground">
        Account role: <span className="font-medium capitalize text-foreground">{profile?.role}</span>
      </div>
    </div>
  );
}
