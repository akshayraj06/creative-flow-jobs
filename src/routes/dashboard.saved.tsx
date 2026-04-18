import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { JobCard, type Job } from "@/components/JobCard";

export const Route = createFileRoute("/dashboard/saved")({
  component: Saved,
});

function Saved() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await supabase
      .from("saved_jobs")
      .select("job_id, jobs(*)")
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false });
    const list: Job[] = ((data || []) as Array<{ jobs: Job | null }>)
      .map((r) => r.jobs)
      .filter((j): j is Job => Boolean(j));
    setJobs(list);
    const { data: apps } = await supabase.from("applications").select("job_id").eq("user_id", user!.id);
    setAppliedIds(new Set((apps || []).map((a: { job_id: string }) => a.job_id)));
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  const unsave = async (jobId: string) => {
    await supabase.from("saved_jobs").delete().eq("user_id", user!.id).eq("job_id", jobId);
    setJobs((p) => p.filter((j) => j.id !== jobId));
    toast("Removed from saved");
  };

  const apply = async (jobId: string) => {
    if (appliedIds.has(jobId)) return;
    const { error } = await supabase.from("applications").insert({ user_id: user!.id, job_id: jobId });
    if (error) return toast.error(error.message);
    setAppliedIds((p) => new Set(p).add(jobId));
    toast.success("Application sent ✦");
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-muted-foreground">Your shortlist</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">Saved jobs</h1>
      </header>
      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-paper/60" />
      ) : jobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-paper/50 p-12 text-center">
          <p className="font-display text-xl">No saved jobs yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Bookmark roles from the feed to find them here.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {jobs.map((j) => (
            <JobCard key={j.id} job={j} saved applied={appliedIds.has(j.id)} onSave={unsave} onApply={apply} />
          ))}
        </div>
      )}
    </div>
  );
}
