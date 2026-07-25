import React, { useMemo, useState } from "react";
import { FilterIcon, SearchIcon } from "lucide-react";
import { useAppStore, labelWaste, statusColor } from "../../context/AppStore";
import { CollectionMap } from "../../components/app/CollectionMap";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { PointStatus, WasteType } from "../../data/types";

const wasteFilters: {value: WasteType | "all";label: string;}[] = [
{ value: "all", label: "Tous" },
{ value: "menager", label: "Ménager" },
{ value: "recyclable", label: "Recyclable" },
{ value: "verre", label: "Verre" },
{ value: "medical", label: "Médical" },
{ value: "industriel", label: "Industriel" }];


const statusFilters: {value: PointStatus | "all";label: string;}[] = [
{ value: "all", label: "Tous statuts" },
{ value: "ok", label: "OK" },
{ value: "plein", label: "Plein" },
{ value: "deborde", label: "Débordé" },
{ value: "hors-service", label: "Hors-service" }];


export function MapView() {
  const { points, collectPoint } = useAppStore();
  const [waste, setWaste] = useState<WasteType | "all">("all");
  const [status, setStatus] = useState<PointStatus | "all">("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
    points.filter(
      (p) =>
      (waste === "all" || p.wasteType === waste) && (
      status === "all" || p.status === status) && (
      q === "" ||
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.address.toLowerCase().includes(q.toLowerCase()))
    ),
    [points, waste, status, q]
  );

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-1">
        <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-card">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-ink-faint" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un point…"
              className="w-full rounded-xl border border-sand-200 bg-sand-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-forest-400" />
            
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-600 text-ink-faint">
            <FilterIcon className="h-3.5 w-3.5" /> Type de déchet
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {wasteFilters.map((f) =>
            <button
              key={f.value}
              onClick={() => setWaste(f.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              waste === f.value ?
              "bg-forest-600 text-white" :
              "bg-sand-100 text-ink-soft hover:bg-forest-50"}`
              }>
              
                {f.label}
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {statusFilters.map((f) =>
            <button
              key={f.value}
              onClick={() => setStatus(f.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              status === f.value ?
              "bg-forest-600 text-white" :
              "bg-sand-100 text-ink-soft hover:bg-forest-50"}`
              }>
              
                {f.label}
              </button>
            )}
          </div>
        </div>

        <div className="max-h-[520px] space-y-2 overflow-y-auto rounded-2xl border border-sand-200 bg-white p-3 shadow-card">
          <p className="px-1 text-xs font-600 text-ink-faint">
            {filtered.length} point(s)
          </p>
          {filtered.map((p) => {
            const sc = statusColor(p.status);
            return (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={`w-full rounded-xl border p-3 text-left transition-colors ${
                selected === p.id ?
                "border-forest-400 bg-forest-50" :
                "border-sand-200 hover:bg-sand-50"}`
                }>
                
                <div className="flex items-center justify-between">
                  <p className="text-sm font-600 text-forest-800">{p.name}</p>
                  <Badge className={`${sc.bg} ${sc.text}`} dot={sc.dot}>
                    {sc.label}
                  </Badge>
                </div>
                <p className="text-xs text-ink-faint">{p.address}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-ink-soft">{labelWaste(p.wasteType)}</span>
                  <span className="text-xs font-600 text-ink-soft">{p.fillLevel}%</span>
                </div>
                {(p.status === "deborde" || p.status === "plein") &&
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2 w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    collectPoint(p.id);
                  }}>
                  
                    Marquer collecté
                  </Button>
                }
              </button>);

          })}
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white p-2 shadow-card">
          <CollectionMap
            points={filtered}
            selectedId={selected}
            onSelect={setSelected}
            height="620px" />
          
        </div>
      </div>
    </div>);

}