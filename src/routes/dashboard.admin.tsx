import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, ChevronLeft, ChevronRight, Search } from "lucide-react";
import {
  TABLE_SCHEMAS,
  type TableSchema,
  type FieldDef,
  getAll,
  createRecord,
  updateRecord,
  deleteRecord,
} from "@/services/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/dashboard/admin")({
  component: AdminPage,
});

type Row = Record<string, unknown>;

function fmtCell(v: unknown): string {
  if (v == null) return "—";
  if (Array.isArray(v)) return v.join(", ") || "—";
  if (typeof v === "object") return JSON.stringify(v);
  if (typeof v === "string" && v.length > 60) return v.slice(0, 57) + "…";
  return String(v);
}

function emptyForFields(fields: FieldDef[]): Row {
  const o: Row = {};
  for (const f of fields) {
    if (f.kind === "tags") o[f.key] = "";
    else if (f.kind === "number") o[f.key] = "";
    else if (f.kind === "boolean") o[f.key] = false;
    else o[f.key] = "";
  }
  return o;
}

function rowToForm(row: Row, fields: FieldDef[]): Row {
  const o: Row = {};
  for (const f of fields) {
    const v = row[f.key];
    if (f.kind === "tags") o[f.key] = Array.isArray(v) ? v.join(", ") : (v ?? "");
    else if (f.kind === "number") o[f.key] = v == null ? "" : String(v);
    else if (f.kind === "boolean") o[f.key] = Boolean(v);
    else o[f.key] = v == null ? "" : String(v);
  }
  return o;
}

function formToValues(form: Row, fields: FieldDef[]): Row {
  const o: Row = {};
  for (const f of fields) {
    const raw = form[f.key];
    if (f.kind === "tags") {
      const s = String(raw ?? "").trim();
      o[f.key] = s ? s.split(",").map((x) => x.trim()).filter(Boolean) : [];
    } else if (f.kind === "number") {
      o[f.key] = raw === "" || raw == null ? null : Number(raw);
    } else if (f.kind === "boolean") {
      o[f.key] = Boolean(raw);
    } else {
      const s = String(raw ?? "").trim();
      o[f.key] = s === "" ? null : s;
    }
  }
  return o;
}

function AdminPage() {
  const tables = Object.keys(TABLE_SCHEMAS);
  const [tableKey, setTableKey] = useState<string>(tables[0]);
  const schema = TABLE_SCHEMAS[tableKey] as TableSchema;

  const [rows, setRows] = useState<Row[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState<Row | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState<Row | null>(null);

  const totalPages = Math.max(1, Math.ceil(count / pageSize));

  const load = async () => {
    setLoading(true);
    try {
      const res = await getAll<Row>(schema.table, {
        page,
        pageSize,
        sort: schema.defaultSort,
        search: schema.searchable && search.trim() ? { column: schema.searchable, query: search.trim() } : undefined,
      });
      setRows(res.rows);
      setCount(res.count);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to load";
      toast.error(msg);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setSearch("");
  }, [tableKey]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableKey, page, search]);

  const openCreate = () => {
    setForm(emptyForFields(schema.fields));
    setCreating(true);
    setEditing(null);
  };
  const openEdit = (row: Row) => {
    setForm(rowToForm(row, schema.fields));
    setEditing(row);
    setCreating(false);
  };
  const closeForm = () => {
    setCreating(false);
    setEditing(null);
  };

  const submitForm = async () => {
    setSaving(true);
    try {
      const values = formToValues(form, schema.fields);
      // Strip nulls for required-only inserts? Keep nulls — Postgres handles.
      if (editing) {
        const id = String(editing[schema.primaryKey]);
        await updateRecord(schema.table, id, values, schema.primaryKey);
        toast.success("Updated");
      } else {
        await createRecord(schema.table, values);
        toast.success("Created");
      }
      closeForm();
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Save failed";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const doDelete = async () => {
    if (!confirmDelete) return;
    try {
      const id = String(confirmDelete[schema.primaryKey]);
      await deleteRecord(schema.table, id, schema.primaryKey);
      toast.success("Deleted");
      setConfirmDelete(null);
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Delete failed";
      toast.error(msg);
    }
  };

  const columns = useMemo(() => [schema.primaryKey, ...schema.display], [schema]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Generic CRUD over Lovable Cloud</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight">Admin</h1>
        </div>
        <Button onClick={openCreate} className="rounded-full">
          <Plus className="h-4 w-4" /> New record
        </Button>
      </header>

      {/* Table picker */}
      <div className="flex flex-wrap gap-2">
        {tables.map((t) => (
          <button
            key={t}
            onClick={() => setTableKey(t)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              t === tableKey ? "bg-primary text-primary-foreground" : "bg-paper text-foreground/80 hover:bg-accent"
            }`}
          >
            {TABLE_SCHEMAS[t].label}
          </button>
        ))}
      </div>

      {/* Search */}
      {schema.searchable && (
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => { setPage(1); setSearch(e.target.value); }}
            placeholder={`Search by ${schema.searchable}…`}
            className="pl-9"
          />
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl bg-paper shadow-card">
        {loading ? (
          <div className="flex items-center justify-center p-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">No records.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-accent/40 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  {columns.map((c) => (
                    <th key={c} className="px-4 py-3 font-medium">{c}</th>
                  ))}
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => (
                  <tr key={String(r[schema.primaryKey])} className="hover:bg-accent/20">
                    {columns.map((c) => (
                      <td key={c} className="px-4 py-3 align-top font-mono text-xs">{fmtCell(r[c])}</td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(r)} aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => setConfirmDelete(r)} aria-label="Delete">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{count} record{count === 1 ? "" : "s"}</span>
        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span>Page {page} / {totalPages}</span>
          <Button size="icon" variant="ghost" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} aria-label="Next">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Create / Edit dialog */}
      <Dialog open={creating || !!editing} onOpenChange={(o) => { if (!o) closeForm(); }}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {editing ? `Edit ${schema.label}` : `New ${schema.label}`}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2 md:grid-cols-2">
            {schema.fields.map((f) => (
              <div key={f.key} className={f.kind === "textarea" ? "md:col-span-2" : ""}>
                <Label htmlFor={f.key}>
                  {f.label}
                  {f.required && <span className="ml-1 text-destructive">*</span>}
                </Label>
                {f.kind === "textarea" ? (
                  <Textarea
                    id={f.key}
                    rows={4}
                    value={String(form[f.key] ?? "")}
                    onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                    className="mt-1.5"
                  />
                ) : f.kind === "boolean" ? (
                  <div className="mt-1.5">
                    <input
                      id={f.key}
                      type="checkbox"
                      checked={Boolean(form[f.key])}
                      onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.checked }))}
                    />
                  </div>
                ) : (
                  <Input
                    id={f.key}
                    type={f.kind === "number" ? "number" : "text"}
                    value={String(form[f.key] ?? "")}
                    onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                    className="mt-1.5"
                    placeholder={f.kind === "tags" ? "comma, separated, values" : undefined}
                  />
                )}
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={closeForm}>Cancel</Button>
            <Button onClick={submitForm} disabled={saving} className="rounded-full">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? "Save" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog open={!!confirmDelete} onOpenChange={(o) => { if (!o) setConfirmDelete(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this record?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. RLS policies still apply — you can only delete rows you own.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={doDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}