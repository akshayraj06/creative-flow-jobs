import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/dashboard/applications")({
  component: Applications,
});

type Row = {
  id: string;
  status: string;
  created_at: string;
  jobs: { id: string; title: string; company: string; category: string } | null;
};

function Applications() {
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("applications")
        .select("id, status, created_at, jobs(id, title, company, category)")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      setRows((data as Row[]) || []);
      setLoading(false);
    })();
  }, [user]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-muted-foreground">Track your activity</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">Applications</h1>
      </header>
      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-paper/60" />
      ) : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-paper/50 p-12 text-center">
          <p className="font-display text-xl">No applications yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Apply to roles from your job feed.</p>
          <Link to="/dashboard" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Browse the feed →
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-paper shadow-card">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <div className="font-display text-base font-semibold">{r.jobs?.title || "—"}</div>
                <div className="mt-0.5 text-sm text-muted-foreground">
                  {r.jobs?.company} · {r.jobs?.category}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                {r.status === "accepted" ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Accepted
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 font-medium text-accent-foreground">
                    <Clock className="h-3.5 w-3.5" /> Pending
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
