import React from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  CheckCircle2Icon,
  ClockIcon,
  CloudIcon,
  MapPinIcon,
  PlayIcon,
  RouteIcon,
  TruckIcon,
  UserIcon } from
"lucide-react";
import { useAppStore } from "../../context/AppStore";
import { RouteStatus } from "../../data/types";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

const statusMeta: Record<RouteStatus, {label: string;bg: string;text: string;dot: string;}> = {
  planifiee: { label: "Planifiée", bg: "bg-sand-100", text: "text-ink-soft", dot: "#7b857f" },
  "en-cours": { label: "En cours", bg: "bg-lime-100", text: "text-lime-600", dot: "#88ab33" },
  terminee: { label: "Terminée", bg: "bg-forest-100", text: "text-forest-700", dot: "#3a7d44" }
};

export function RoutesPage() {
  const { routes, points, advanceRoute } = useAppStore();

  const totalCo2 = routes.reduce((s, r) => s + r.co2SavedKg, 0);
  const totalKm = routes.reduce((s, r) => s + r.distanceKm, 0);

  const generatePlan = () => {
    const overloaded = points.filter((p) => p.status === "plein" || p.status === "deborde");
    // Re-activate first planned/completed route as a fresh plan trigger
    const planned = routes.find((r) => r.status === "planifiee");
    if (planned) advanceRoute(planned.id, "en-cours");
    return overloaded;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-sand-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-600 text-forest-800">Planification automatique des tournées</h2>
          <p className="text-sm text-ink-faint">
            {routes.length} tournées · {totalKm.toFixed(1)} km · {totalCo2} kg CO₂ évités
          </p>
        </div>
        <Button onClick={generatePlan}>
          <RouteIcon className="h-4 w-4" /> Optimiser & lancer la prochaine
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {routes.map((r) => {
          const meta = statusMeta[r.status];
          const rPoints = r.pointIds.
          map((id) => points.find((p) => p.id === id)).
          filter(Boolean);
          return (
            <div key={r.id} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-600 text-forest-800">{r.name}</p>
                  <p className="text-xs text-ink-faint">
                    {format(new Date(r.date), "EEEE d MMM · HH'h'mm", { locale: fr })}
                  </p>
                </div>
                <Badge className={`${meta.bg} ${meta.text}`} dot={meta.dot}>
                  {meta.label}
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-ink-soft">
                  <UserIcon className="h-4 w-4 text-forest-500" /> {r.driver}
                </div>
                <div className="flex items-center gap-2 text-ink-soft">
                  <TruckIcon className="h-4 w-4 text-forest-500" /> {r.vehicle}
                </div>
                <div className="flex items-center gap-2 text-ink-soft">
                  <ClockIcon className="h-4 w-4 text-forest-500" /> {r.durationMin} min · {r.distanceKm} km
                </div>
                <div className="flex items-center gap-2 text-ink-soft">
                  <CloudIcon className="h-4 w-4 text-forest-500" /> {r.co2SavedKg} kg CO₂
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-sand-50 p-3">
                <p className="mb-2 text-xs font-600 text-ink-faint">
                  {rPoints.length} arrêt(s)
                </p>
                <ol className="space-y-1.5">
                  {rPoints.map((p, i) =>
                  <li key={p!.id} className="flex items-center gap-2 text-sm text-ink-soft">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-forest-600 text-[10px] font-600 text-white">
                        {i + 1}
                      </span>
                      <MapPinIcon className="h-3.5 w-3.5 text-forest-400" />
                      {p!.name}
                    </li>
                  )}
                </ol>
              </div>

              <div className="mt-4 flex gap-2">
                {r.status === "planifiee" &&
                <Button size="sm" className="flex-1" onClick={() => advanceRoute(r.id, "en-cours")}>
                    <PlayIcon className="h-4 w-4" /> Démarrer
                  </Button>
                }
                {r.status === "en-cours" &&
                <Button size="sm" variant="secondary" className="flex-1" onClick={() => advanceRoute(r.id, "terminee")}>
                    <CheckCircle2Icon className="h-4 w-4" /> Terminer la tournée
                  </Button>
                }
                {r.status === "terminee" &&
                <div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest-50 py-2 text-sm font-600 text-forest-700">
                    <CheckCircle2Icon className="h-4 w-4" /> Collecte réalisée
                  </div>
                }
              </div>
            </div>);

        })}
      </div>
    </div>);

}