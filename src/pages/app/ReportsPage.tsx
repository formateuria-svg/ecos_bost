import React, { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { AlertTriangleIcon, CheckIcon, PlusIcon, XIcon } from "lucide-react";
import { useAppStore, labelReportType } from "../../context/AppStore";
import { Report, ReportPriority, ReportStatus } from "../../data/types";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

const priorityMeta: Record<ReportPriority, {bg: string;text: string;dot: string;label: string;}> = {
  basse: { bg: "bg-sand-100", text: "text-ink-soft", dot: "#7b857f", label: "Basse" },
  moyenne: { bg: "bg-lime-100", text: "text-lime-600", dot: "#88ab33", label: "Moyenne" },
  haute: { bg: "bg-orange-100", text: "text-amber-warm", dot: "#d98324", label: "Haute" }
};

const statusMeta: Record<ReportStatus, {label: string;bg: string;text: string;}> = {
  nouveau: { label: "Nouveau", bg: "bg-orange-100", text: "text-amber-warm" },
  "en-cours": { label: "En cours", bg: "bg-lime-100", text: "text-lime-600" },
  resolu: { label: "Résolu", bg: "bg-forest-100", text: "text-forest-700" }
};

const typeOptions: Report["type"][] = ["debordement", "bac-casse", "depot-sauvage", "acces-bloque"];

export function ReportsPage() {
  const { reports, points, addReport, setReportStatus } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<ReportStatus | "all">("all");

  const [form, setForm] = useState({
    pointId: points[0]?.id ?? "",
    type: "debordement" as Report["type"],
    priority: "moyenne" as ReportPriority,
    description: ""
  });
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.pointId) return setError("Sélectionnez un point");
    if (!form.description.trim()) return setError("Ajoutez une description");
    addReport({
      pointId: form.pointId,
      type: form.type,
      priority: form.priority,
      description: form.description.trim()
    });
    setShowForm(false);
    setForm({ pointId: points[0]?.id ?? "", type: "debordement", priority: "moyenne", description: "" });
    setError("");
  };

  const filtered = reports.filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-600 text-forest-800">Signalements des débordements & incidents</h2>
          <p className="text-sm text-ink-faint">
            {reports.filter((r) => r.status !== "resolu").length} ouvert(s) · {reports.length} au total
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <PlusIcon className="h-4 w-4" /> Nouveau signalement
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", "nouveau", "en-cours", "resolu"] as const).map((f) =>
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`rounded-full px-3.5 py-1.5 text-xs font-600 transition-colors ${
          filter === f ? "bg-forest-600 text-white" : "bg-white text-ink-soft border border-sand-200 hover:bg-forest-50"}`
          }>
          
            {f === "all" ? "Tous" : statusMeta[f].label}
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.length === 0 &&
        <p className="text-sm text-ink-faint">Aucun signalement dans cette catégorie.</p>
        }
        {filtered.map((r) => {
          const pm = priorityMeta[r.priority];
          const sm = statusMeta[r.status];
          return (
            <div key={r.id} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-amber-warm">
                    <AlertTriangleIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-600 text-forest-800">{labelReportType(r.type)}</p>
                    <p className="text-xs text-ink-faint">{r.pointName} · {r.id}</p>
                  </div>
                </div>
                <Badge className={`${sm.bg} ${sm.text}`}>{sm.label}</Badge>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{r.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-faint">
                <Badge className={`${pm.bg} ${pm.text}`} dot={pm.dot}>Priorité {pm.label}</Badge>
                <span>· {r.reportedBy}</span>
                <span>· il y a {formatDistanceToNow(new Date(r.createdAt), { locale: fr })}</span>
              </div>
              {r.status !== "resolu" &&
              <div className="mt-4 flex gap-2">
                  {r.status === "nouveau" &&
                <Button size="sm" variant="outline" onClick={() => setReportStatus(r.id, "en-cours")}>
                      Prendre en charge
                    </Button>
                }
                  <Button size="sm" variant="secondary" onClick={() => setReportStatus(r.id, "resolu")}>
                    <CheckIcon className="h-4 w-4" /> Marquer résolu
                  </Button>
                </div>
              }
            </div>);

        })}
      </div>

      {showForm &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-600 text-forest-800">Nouveau signalement</h3>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-1.5 text-ink-soft hover:bg-sand-100" aria-label="Fermer">
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={submit} className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-1 block text-sm font-600 text-ink-soft">Point concerné</span>
                <select value={form.pointId} onChange={(e) => setForm({ ...form, pointId: e.target.value })} className="eco-input2">
                  {points.map((p) =>
                <option key={p.id} value={p.id}>{p.name}</option>
                )}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-1 block text-sm font-600 text-ink-soft">Type</span>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Report["type"] })} className="eco-input2">
                    {typeOptions.map((t) =>
                  <option key={t} value={t}>{labelReportType(t)}</option>
                  )}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-600 text-ink-soft">Priorité</span>
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as ReportPriority })} className="eco-input2">
                    <option value="basse">Basse</option>
                    <option value="moyenne">Moyenne</option>
                    <option value="haute">Haute</option>
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block text-sm font-600 text-ink-soft">Description</span>
                <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Décrivez l'incident constaté…"
                className="eco-input2 resize-none" />
              
              </label>
              {error && <p className="text-xs text-amber-warm">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Annuler</Button>
                <Button type="submit">Envoyer le signalement</Button>
              </div>
            </form>
          </div>
        </div>
      }
      <style>{`.eco-input2{width:100%;border-radius:0.75rem;border:1px solid #e9e1cd;background:#faf8f2;padding:0.55rem 0.75rem;font-size:0.875rem;outline:none}.eco-input2:focus{border-color:#5f9d63}`}</style>
    </div>);

}