// Generic data-access layer over Lovable Cloud (Supabase).
// Reusable CRUD helpers — works across any table in the public schema.
// All operations respect RLS policies of the authenticated user.
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type TableName = keyof Database["public"]["Tables"];

export type ListOptions = {
  search?: { column: string; query: string };
  filters?: Record<string, string | number | boolean | null>;
  sort?: { column: string; ascending?: boolean };
  page?: number;
  pageSize?: number;
  select?: string;
};

export type ListResult<T> = {
  rows: T[];
  count: number;
  page: number;
  pageSize: number;
};

function log(scope: string, payload: unknown) {
  if (typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.debug(`[db:${scope}]`, payload);
  }
}

export async function getAll<T = Record<string, unknown>>(
  table: TableName,
  opts: ListOptions = {}
): Promise<ListResult<T>> {
  const page = opts.page ?? 1;
  const pageSize = opts.pageSize ?? 20;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let q: any = supabase.from(table).select(opts.select ?? "*", { count: "exact" });

  if (opts.filters) {
    for (const [k, v] of Object.entries(opts.filters)) {
      if (v === null) q = q.is(k, null);
      else q = q.eq(k, v);
    }
  }
  if (opts.search?.query) {
    q = q.ilike(opts.search.column, `%${opts.search.query}%`);
  }
  if (opts.sort) {
    q = q.order(opts.sort.column, { ascending: opts.sort.ascending ?? true });
  }
  q = q.range(from, to);

  const { data, error, count } = await q;
  if (error) {
    log("getAll:error", { table, error });
    throw error;
  }
  return { rows: (data ?? []) as T[], count: count ?? 0, page, pageSize };
}

export async function getById<T = Record<string, unknown>>(
  table: TableName,
  id: string,
  pk: string = "id"
): Promise<T | null> {
  const { data, error } = await supabase.from(table).select("*").eq(pk, id).maybeSingle();
  if (error) {
    log("getById:error", { table, id, error });
    throw error;
  }
  return (data as T) ?? null;
}

export async function createRecord<T = Record<string, unknown>>(
  table: TableName,
  values: Record<string, unknown>
): Promise<T> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase.from(table) as any).insert(values).select().single();
  if (error) {
    log("create:error", { table, error });
    throw error;
  }
  return data as T;
}

export async function updateRecord<T = Record<string, unknown>>(
  table: TableName,
  id: string,
  values: Record<string, unknown>,
  pk: string = "id"
): Promise<T> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase.from(table) as any)
    .update(values)
    .eq(pk, id)
    .select()
    .single();
  if (error) {
    log("update:error", { table, id, error });
    throw error;
  }
  return data as T;
}

export async function deleteRecord(
  table: TableName,
  id: string,
  pk: string = "id"
): Promise<void> {
  const { error } = await supabase.from(table).delete().eq(pk, id);
  if (error) {
    log("delete:error", { table, id, error });
    throw error;
  }
}

// Schema descriptors used by the admin UI to render forms / tables.
export type FieldKind = "text" | "textarea" | "number" | "boolean" | "tags" | "readonly";
export type FieldDef = { key: string; label: string; kind: FieldKind; required?: boolean };
export type TableSchema = {
  table: TableName;
  label: string;
  primaryKey: string;
  display: string[];     // columns shown in table view
  fields: FieldDef[];    // columns editable in form
  defaultSort?: { column: string; ascending?: boolean };
  searchable?: string;   // column used by the search box
};

export const TABLE_SCHEMAS: Record<string, TableSchema> = {
  jobs: {
    table: "jobs",
    label: "Jobs",
    primaryKey: "id",
    display: ["title", "company", "category", "job_type", "location"],
    searchable: "title",
    defaultSort: { column: "created_at", ascending: false },
    fields: [
      { key: "title", label: "Title", kind: "text", required: true },
      { key: "company", label: "Company", kind: "text", required: true },
      { key: "category", label: "Category", kind: "text", required: true },
      { key: "job_type", label: "Type", kind: "text" },
      { key: "location", label: "Location", kind: "text" },
      { key: "budget_min", label: "Budget min", kind: "number" },
      { key: "budget_max", label: "Budget max", kind: "number" },
      { key: "skills", label: "Skills", kind: "tags" },
      { key: "description", label: "Description", kind: "textarea", required: true },
    ],
  },
  profiles: {
    table: "profiles",
    label: "Profiles",
    primaryKey: "id",
    display: ["full_name", "role", "portfolio_url"],
    searchable: "full_name",
    defaultSort: { column: "created_at", ascending: false },
    fields: [
      { key: "full_name", label: "Full name", kind: "text" },
      { key: "bio", label: "Bio", kind: "textarea" },
      { key: "skills", label: "Skills", kind: "tags" },
      { key: "portfolio_url", label: "Portfolio URL", kind: "text" },
      { key: "avatar_url", label: "Avatar URL", kind: "text" },
    ],
  },
  saved_jobs: {
    table: "saved_jobs",
    label: "Saved jobs",
    primaryKey: "id",
    display: ["job_id", "user_id", "created_at"],
    defaultSort: { column: "created_at", ascending: false },
    fields: [
      { key: "job_id", label: "Job ID", kind: "text", required: true },
    ],
  },
  applications: {
    table: "applications",
    label: "Applications",
    primaryKey: "id",
    display: ["job_id", "status", "created_at"],
    defaultSort: { column: "created_at", ascending: false },
    fields: [
      { key: "job_id", label: "Job ID", kind: "text", required: true },
      { key: "status", label: "Status", kind: "text" },
      { key: "cover_letter", label: "Cover letter", kind: "textarea" },
    ],
  },
};