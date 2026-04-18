import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { JobCard, type Job } from "@/components/JobCard";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/dashboard/")({
  component: JobFeed,
});

const CATEGORIES = ["All", "Graphic Design", "Motion Design", "UI/UX", "Writing", "Video Editing", "Illustration", "Web Design", "Content Creation"];

function JobFeed() {
  const { user, profile } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      const [{ data: jobsData }, { data: saved }, { data: apps }] = await Promise.all([
        supabase.from("jobs").select("*").order("created_at", { ascending: false }),
        supabase.from("saved_jobs").select("job_id").eq("user_id", user!.id),
        supabase.from("applications").select("job_id").eq("user_id", user!.id),
      ]);
      setJobs((jobsData as Job[]) || []);
      setSavedIds(new Set((saved || []).map((s: { job_id: string }) => s.job_id)));
      setAppliedIds(new Set((apps || []).map((a: { job_id: string }) => a.job_id)));
      setLoading(false);
    })();
  }, [user]);

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      const catOk = category === "All" || j.category === category;
      const qOk = !q || (j.title + j.company + j.description).toLowerCase().includes(q.toLowerCase());
      return catOk && qOk;
    });
  }, [jobs, category, q]);

  const toggleSave = async (jobId: string) => {
    if (savedIds.has(jobId)) {
      await supabase.from("saved_jobs").delete().eq("user_id", user!.id).eq("job_id", jobId);
      setSavedIds((p) => { const n = new Set(p); n.delete(jobId); return n; });
      toast("Removed from saved");
    } else {
      await supabase.from("saved_jobs").insert({ user_id: user!.id, job_id: jobId });
      setSavedIds((p) => new Set(p).add(jobId));
      toast.success("Saved for later");
    }
  };

  const apply = async (jobId: string) => {
    if (appliedIds.has(jobId)) return;
    const { error } = await supabase.from("applications").insert({ user_id: user!.id, job_id: jobId });
    if (error) return toast.error(error.message);
    setAppliedIds((p) => new Set(p).add(jobId));
    toast.success("Application sent ✦");
  };

  const completion = useMemo(() => {
    if (!profile) return 0;
    const fields = [profile.full_name, profile.bio, profile.portfolio_url, (profile.skills || []).length > 0];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  }, [profile]);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back,</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight">
            {profile?.full_name || "creator"} ✦
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-paper p-4 shadow-card">
            <div className="text-xs text-muted-foreground">Profile completion</div>
            <div className="mt-1 flex items-center gap-3">
              <div className="h-2 w-32 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary transition-all" style={{ width: `${completion}%` }} />
              </div>
              <span className="font-display text-sm font-semibold">{completion}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search + filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs, companies, skills…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-12 rounded-full border-border bg-paper pl-11 text-base shadow-soft"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                category === c
                  ? "border-ink bg-ink text-primary-foreground"
                  : "border-border bg-paper text-foreground/70 hover:border-foreground/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-56 animate-pulse rounded-2xl bg-paper/60" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-paper/50 p-12 text-center">
          <p className="font-display text-xl">No jobs match those filters yet.</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a different category or search.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((j) => (
            <JobCard
              key={j.id}
              job={j}
              saved={savedIds.has(j.id)}
              applied={appliedIds.has(j.id)}
              onSave={toggleSave}
              onApply={apply}
            />
          ))}
        </div>
      )}
    </div>
  );
}
