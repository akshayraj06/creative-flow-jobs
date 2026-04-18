import { Bookmark, BookmarkCheck, MapPin, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type Job = {
  id: string;
  title: string;
  company: string;
  description: string;
  category: string;
  job_type: string;
  location: string;
  budget_min: number | null;
  budget_max: number | null;
  skills: string[];
  created_at: string;
};

export function JobCard({
  job,
  saved,
  applied,
  onSave,
  onApply,
}: {
  job: Job;
  saved?: boolean;
  applied?: boolean;
  onSave?: (id: string) => void;
  onApply?: (id: string) => void;
}) {
  const budget =
    job.budget_min && job.budget_max
      ? `$${job.budget_min.toLocaleString()}–$${job.budget_max.toLocaleString()}`
      : "Negotiable";

  return (
    <article className="group relative flex flex-col gap-4 rounded-2xl bg-paper p-6 shadow-card transition hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Badge variant="secondary" className="mb-2 bg-accent text-accent-foreground border-0">
            {job.category}
          </Badge>
          <h3 className="font-display text-xl font-semibold leading-snug text-balance">
            {job.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
        </div>
        {onSave && (
          <button
            onClick={() => onSave(job.id)}
            aria-label={saved ? "Unsave job" : "Save job"}
            className="rounded-full p-2 text-foreground/60 hover:bg-accent hover:text-foreground transition"
          >
            {saved ? <BookmarkCheck className="h-5 w-5 text-primary" /> : <Bookmark className="h-5 w-5" />}
          </button>
        )}
      </div>

      <p className="text-sm text-foreground/75 line-clamp-2 text-pretty">{job.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {job.skills.slice(0, 4).map((s) => (
          <span
            key={s}
            className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-foreground/70"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border/70 pt-4">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
          <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{job.job_type}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-semibold text-primary">{budget}</span>
          {onApply && (
            <Button size="sm" onClick={() => onApply(job.id)} disabled={applied}>
              {applied ? "Applied" : "Apply"}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
