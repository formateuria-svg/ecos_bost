import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis } from
"recharts";
import { CloudIcon, RecycleIcon, TrendingUpIcon, Trash2Icon } from "lucide-react";
import { monthlyStats, recyclingByType } from "../../data/mockData";
import { Badge } from "../../components/ui/Badge";

export function RecyclingPage() {
  const totalRecycle = recyclingByType.reduce((s, r) => s + r.value, 0);
  const recyclableShare = Math.round(
    recyclingByType.find((r) => r.name === "Recyclable")!.value / totalRecycle * 100
  );
  const lastCo2 = monthlyStats[monthlyStats.length - 1].co2;
  const totalCo2Year = monthlyStats.reduce((s, m) => s + m.co2, 0);

  const kpis = [
  { label: "Volume recyclé (mois)", value: "224 t", icon: RecycleIcon, accent: "bg-forest-600" },
  { label: "Taux de valorisation", value: "68%", icon: TrendingUpIcon, accent: "bg-lime-500" },
  { label: "CO₂ évité (mois)", value: `${(lastCo2 / 1000).toFixed(1)} t`, icon: CloudIcon, accent: "bg-forest-700" },
  { label: "Déchets enfouis évités", value: "312 t", icon: Trash2Icon, accent: "bg-amber-warm" }];


  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) =>
        <div key={k.label} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${k.accent}`}>
              <k.icon className="h-5 w-5" />
            </span>
            <p className="mt-4 font-display text-3xl font-600 text-forest-800">{k.value}</p>
            <p className="text-sm text-ink-faint">{k.label}</p>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-600 text-forest-800">Recyclable vs. Ménager</h2>
              <p className="text-sm text-ink-faint">Volumes mensuels (tonnes)</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats} margin={{ left: -16, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9e1cd" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#7b857f" fontSize={12} />
                <YAxis tickLine={false} axisLine={false} stroke="#7b857f" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e9e1cd" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="recycle" name="Recyclable" fill="#3a7d44" radius={[4, 4, 0, 0]} />
                <Bar dataKey="menager" name="Ménager" fill="#a3c644" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-600 text-forest-800">Répartition par filière</h2>
              <p className="text-sm text-ink-faint">Ce mois-ci</p>
            </div>
            <Badge className="bg-forest-100 text-forest-700">{recyclableShare}% recyclable</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={recyclingByType}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}>
                  
                  {recyclingByType.map((entry) =>
                  <Cell key={entry.name} fill={entry.color} />
                  )}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e9e1cd" }}
                  formatter={(v: number, n) => [`${v} t`, n]} />
                
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-600 text-forest-800">Tableau de bord CO₂ évité</h2>
            <p className="text-sm text-ink-faint">
              {(totalCo2Year / 1000).toFixed(1)} t cumulées sur l'année
            </p>
          </div>
          <Badge className="bg-lime-100 text-lime-600" dot="#88ab33">En progression</Badge>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyStats} margin={{ left: -16, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e9e1cd" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#7b857f" fontSize={12} />
              <YAxis tickLine={false} axisLine={false} stroke="#7b857f" fontSize={12} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid #e9e1cd" }}
                formatter={(v: number) => [`${v} kg`, "CO₂ évité"]} />
              
              <Line type="monotone" dataKey="co2" stroke="#2f6b3f" strokeWidth={3} dot={{ r: 4, fill: "#2f6b3f" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>);

}