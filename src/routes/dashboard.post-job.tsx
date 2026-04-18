import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/dashboard/post-job")({
  component: PostJob,
});

const schema = z.object({
  title: z.string().trim().min(3).max(120),
  company: z.string().trim().min(1).max(80),
  description: z.string().trim().min(20).max(2000),
  category: z.string().min(1).max(60),
  job_type: z.string().min(1).max(40),
  location: z.string().min(1).max(80),
  budget_min: z.number().int().min(0).max(1_000_000).optional(),
  budget_max: z.number().int().min(0).max(1_000_000).optional(),
  skills: z.string().max(300).optional(),
});

function PostJob() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    company: "",
    description: "",
    category: "Graphic Design",
    job_type: "Freelance",
    location: "Remote",
    budget_min: "",
    budget_max: "",
    skills: "",
  });

  if (profile && profile.role !== "employer") {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-paper/50 p-12 text-center">
        <h1 className="font-display text-2xl">Employer accounts only</h1>
        <p className="mt-2 text-sm text-muted-foreground">Switch your account to "employer" to post jobs.</p>
      </div>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({
      ...form,
      budget_min: form.budget_min ? Number(form.budget_min) : undefined,
      budget_max: form.budget_max ? Number(form.budget_max) : undefined,
    });
    if (!parsed.success) return toast.error(parsed.error.issues[0]?.message || "Invalid input");

    setLoading(true);
    const skills = (form.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
    const { error } = await supabase.from("jobs").insert({
      title: parsed.data.title,
      company: parsed.data.company,
      description: parsed.data.description,
      category: parsed.data.category,
      job_type: parsed.data.job_type,
      location: parsed.data.location,
      budget_min: parsed.data.budget_min ?? null,
      budget_max: parsed.data.budget_max ?? null,
      skills,
      posted_by: user!.id,
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Job posted ✦");
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-muted-foreground">Reach verified creative talent</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">Post a job</h1>
      </header>

      <form onSubmit={submit} className="rounded-2xl bg-paper p-6 shadow-card md:p-8 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="title">Role title</Label>
            <Input id="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1.5" required />
          </div>
          <div>
            <Label htmlFor="company">Company</Label>
            <Input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1.5" required />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Input id="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1.5" required />
          </div>
          <div>
            <Label htmlFor="job_type">Type</Label>
            <Input id="job_type" value={form.job_type} onChange={(e) => setForm({ ...form, job_type: e.target.value })} className="mt-1.5" placeholder="Freelance, Contract, Full-time" />
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input id="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="budget_min">Budget min ($)</Label>
            <Input id="budget_min" type="number" value={form.budget_min} onChange={(e) => setForm({ ...form, budget_min: e.target.value })} className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="budget_max">Budget max ($)</Label>
            <Input id="budget_max" type="number" value={form.budget_max} onChange={(e) => setForm({ ...form, budget_max: e.target.value })} className="mt-1.5" />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="skills">Required skills <span className="text-muted-foreground">(comma-separated)</span></Label>
            <Input id="skills" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="mt-1.5" placeholder="Figma, Branding, Illustrator" />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" rows={6} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1.5" required />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={loading} className="rounded-full px-6">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Publish job
          </Button>
        </div>
      </form>
    </div>
  );
}
