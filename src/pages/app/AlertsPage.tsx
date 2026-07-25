import React from "react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import {
  AlertTriangleIcon,
  BellIcon,
  CheckCheckIcon,
  InfoIcon,
  TruckIcon,
  WrenchIcon } from
"lucide-react";
import { useAppStore } from "../../context/AppStore";
import { AlertType } from "../../data/types";
import { Button } from "../../components/ui/Button";

const typeMeta: Record<AlertType, {icon: React.ComponentType<{className?: string;}>;bg: string;text: string;}> = {
  collecte: { icon: TruckIcon, bg: "bg-forest-100", text: "text-forest-700" },
  debordement: { icon: AlertTriangleIcon, bg: "bg-orange-100", text: "text-amber-warm" },
  maintenance: { icon: WrenchIcon, bg: "bg-lime-100", text: "text-lime-600" },
  info: { icon: InfoIcon, bg: "bg-sand-100", text: "text-ink-soft" }
};

export function AlertsPage() {
  const { alerts, markAlertRead, markAllAlertsRead } = useAppStore();
  const unread = alerts.filter((a) => !a.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-600 text-forest-800">Alertes de collecte</h2>
          <p className="text-sm text-ink-faint">
            {unread > 0 ? `${unread} non lue(s)` : "Tout est à jour"}
          </p>
        </div>
        {unread > 0 &&
        <Button variant="outline" size="sm" onClick={markAllAlertsRead}>
            <CheckCheckIcon className="h-4 w-4" /> Tout marquer comme lu
          </Button>
        }
      </div>

      <div className="space-y-3">
        {alerts.length === 0 &&
        <div className="rounded-2xl border border-sand-200 bg-white p-10 text-center shadow-card">
            <BellIcon className="mx-auto h-8 w-8 text-ink-faint" />
            <p className="mt-2 text-sm text-ink-faint">Aucune alerte pour le moment.</p>
          </div>
        }
        {alerts.map((a) => {
          const meta = typeMeta[a.type];
          const Icon = meta.icon;
          return (
            <div
              key={a.id}
              className={`flex items-start gap-4 rounded-2xl border p-4 shadow-card transition-colors ${
              a.read ? "border-sand-200 bg-white" : "border-forest-200 bg-forest-50/50"}`
              }>
              
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.bg} ${meta.text}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-600 text-forest-800">{a.title}</p>
                  {!a.read && <span className="h-2 w-2 rounded-full bg-amber-warm" aria-label="non lu" />}
                </div>
                <p className="text-sm text-ink-soft">{a.message}</p>
                <p className="mt-1 text-xs text-ink-faint">
                  il y a {formatDistanceToNow(new Date(a.createdAt), { locale: fr })}
                </p>
              </div>
              {!a.read &&
              <button
                onClick={() => markAlertRead(a.id)}
                className="shrink-0 rounded-lg px-2 py-1 text-xs font-600 text-forest-600 hover:bg-forest-100">
                
                  Marquer lu
                </button>
              }
            </div>);

        })}
      </div>
    </div>);

}