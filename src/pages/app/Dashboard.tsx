import React from "react";
import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  CartesianGrid } from
"recharts";
import {
  AlertTriangleIcon,
  ArrowUpRightIcon,
  CloudIcon,
  MapPinIcon,
  RecycleIcon,
  TruckIcon } from
"lucide-react";
import { useAppStore, statusColor, labelWaste } from "../../context/AppStore";
import { monthlyStats } from "../../data/mockData";
import { CollectionMap } from "../../components/app/CollectionMap";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";

export function Dashboard() {
  const { points, routes, reports, collectPoint } = useAppStore();

  const overdue = points.filter((p) => p.status === "deborde").length;
  const activeRoutes = routes.filter((r) => r.status !== "terminee").length;
  const openReports = reports.filter((r) => r.status !== "resolu").length;
  const co2 = monthlyStats[monthlyStats.length - 1].co2;

  const stats = [
  { label: "Points de collecte", value: points.length, icon: MapPinIcon, to: "/app/points", accent: "bg-forest-600" },
  { label: "Tournées actives", value: activeRoutes, icon: TruckIcon, to: "/app/tournees", accent: "bg-lime-500" },
  { label: "Signalements ouverts", value: openReports, icon: AlertTriangleIcon, to: "/app/signalements", accent: "bg-amber-warm" },
  { label: "CO₂ évité (mois)", value: `${(co2 / 1000).toFixed(1)} t`, icon: CloudIcon, to: "/app/recyclage", accent: "bg-forest-700" }];


  const priority = [...points].
  filter((p) => p.status === "deborde" || p.status === "plein").
  sort((a, b) => b.fillLevel - a.fillLevel).
  slice(0, 4);

  return (
    <div className="space-y-6">
      {overdue > 0 &&
      <div className="flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-amber-warm">
          <AlertTriangleIcon className="h-5 w-5 shrink-0" />
          <span>
            <strong>{overdue} point(s) en débordement</strong> nécessitent une
            collecte prioritaire.
          </span>
          <Link to="/app/signalements" className="ml-auto shrink-0 font-600 hover:underline">
            Voir →
          </Link>
        </div>
      }

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) =>
        <Link
          key={s.label}
          to={s.to}
          className="group rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition-shadow hover:shadow-soft">
          
            <div className="flex items-center justify-between">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${s.accent}`}>
                <s.icon className="h-5 w-5" />
              </span>
              <ArrowUpRightIcon className="h-4 w-4 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <p className="mt-4 font-display text-3xl font-600 text-forest-800">{s.value}</p>
            <p className="text-sm text-ink-faint">{s.label}</p>
          </Link>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* CO2 chart */}
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-600 text-forest-800">Impact CO₂ évité</h2>
              <p className="text-sm text-ink-faint">7 derniers mois (kg)</p>
            </div>
            <Badge className="bg-lime-100 text-lime-600" dot="#88ab33">
              +9,8%
            </Badge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyStats} margin={{ left: 0, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="co2grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3a7d44" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#3a7d44" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9e1cd" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#7b857f" fontSize={12} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e9e1cd" }}
                  formatter={(v: number) => [`${v} kg`, "CO₂ évité"]} />
                
                <Area
                  type="monotone"
                  dataKey="co2"
                  stroke="#3a7d44"
                  strokeWidth={2.5}
                  fill="url(#co2grad)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority collections */}
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-600 text-forest-800">Collectes prioritaires</h2>
            <RecycleIcon className="h-5 w-5 text-forest-500" />
          </div>
          <div className="mt-4 space-y-3">
            {priority.length === 0 &&
            <p className="text-sm text-ink-faint">Aucune collecte urgente 🎉</p>
            }
            {priority.map((p) => {
              const sc = statusColor(p.status);
              return (
                <div key={p.id} className="rounded-xl border border-sand-200 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-600 text-forest-800">{p.name}</p>
                    <Badge className={`${sc.bg} ${sc.text}`} dot={sc.dot}>
                      {p.fillLevel}%
                    </Badge>
                  </div>
                  <p className="text-xs text-ink-faint">{labelWaste(p.wasteType)}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-2 w-full"
                    onClick={() => collectPoint(p.id)}>
                    
                    Marquer comme collecté
                  </Button>
                </div>);

            })}
          </div>
        </div>
      </div>

      {/* Map preview */}
      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-600 text-forest-800">Vue d'ensemble du réseau</h2>
            <p className="text-sm text-ink-faint">État des points en temps réel</p>
          </div>
          <Button as="link" to="/app/carte" variant="outline" size="sm">
            Ouvrir la carte
          </Button>
        </div>
        <CollectionMap points={points} height="360px" />
      </div>
    </div>);

}