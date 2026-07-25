import React, { createContext, useContext, useMemo, useState } from "react";
import {
  AppAlert,
  CollectionPoint,
  CollectionRoute,
  PointStatus,
  Report,
  ReportStatus,
  RouteStatus,
  WasteType } from
"../data/types";
import {
  initialAlerts,
  initialPoints,
  initialReports,
  initialRoutes } from
"../data/mockData";

interface NewPointInput {
  name: string;
  address: string;
  lat: number;
  lng: number;
  wasteType: WasteType;
  binCount: number;
}

interface NewReportInput {
  pointId: string;
  type: Report["type"];
  priority: Report["priority"];
  description: string;
}

interface AppStoreValue {
  points: CollectionPoint[];
  routes: CollectionRoute[];
  reports: Report[];
  alerts: AppAlert[];
  addPoint: (input: NewPointInput) => CollectionPoint;
  setPointStatus: (id: string, status: PointStatus) => void;
  collectPoint: (id: string) => void;
  addReport: (input: NewReportInput) => void;
  setReportStatus: (id: string, status: ReportStatus) => void;
  advanceRoute: (id: string, status: RouteStatus) => void;
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;
  pushAlert: (a: Omit<AppAlert, "id" | "createdAt" | "read">) => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

let idCounter = 5000;
const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

function statusFromFill(fill: number): PointStatus {
  if (fill >= 95) return "deborde";
  if (fill >= 70) return "plein";
  return "ok";
}

export function AppStoreProvider({ children }: {children: React.ReactNode;}) {
  const [points, setPoints] = useState<CollectionPoint[]>(initialPoints);
  const [routes, setRoutes] = useState<CollectionRoute[]>(initialRoutes);
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [alerts, setAlerts] = useState<AppAlert[]>(initialAlerts);

  const pushAlert: AppStoreValue["pushAlert"] = (a) => {
    setAlerts((prev) => [
    { ...a, id: nextId("AL"), createdAt: new Date().toISOString(), read: false },
    ...prev]
    );
  };

  const addPoint: AppStoreValue["addPoint"] = (input) => {
    const point: CollectionPoint = {
      id: nextId("PT"),
      name: input.name,
      address: input.address,
      lat: input.lat,
      lng: input.lng,
      wasteType: input.wasteType,
      status: "ok",
      fillLevel: 0,
      binCount: input.binCount,
      lastCollected: new Date().toISOString(),
      qrCode: `ECO-${idCounter}-NEW`
    };
    setPoints((prev) => [point, ...prev]);
    pushAlert({
      type: "info",
      title: "Nouveau point de collecte",
      message: `${point.name} a été déclaré et ajouté à la carte.`
    });
    return point;
  };

  const setPointStatus: AppStoreValue["setPointStatus"] = (id, status) => {
    setPoints((prev) =>
    prev.map((p) => p.id === id ? { ...p, status } : p)
    );
  };

  const collectPoint: AppStoreValue["collectPoint"] = (id) => {
    setPoints((prev) =>
    prev.map((p) =>
    p.id === id ?
    {
      ...p,
      fillLevel: 0,
      status: "ok",
      lastCollected: new Date().toISOString()
    } :
    p
    )
    );
    const pt = points.find((p) => p.id === id);
    pushAlert({
      type: "collecte",
      title: "Point collecté",
      message: `${pt ? pt.name : id} a été vidé et remis à 0%.`
    });
  };

  const addReport: AppStoreValue["addReport"] = (input) => {
    const point = points.find((p) => p.id === input.pointId);
    const report: Report = {
      id: nextId("SIG"),
      pointId: input.pointId,
      pointName: point ? point.name : input.pointId,
      type: input.type,
      priority: input.priority,
      status: "nouveau",
      description: input.description,
      reportedBy: "Vous (tableau de bord)",
      createdAt: new Date().toISOString()
    };
    setReports((prev) => [report, ...prev]);
    if (input.type === "debordement" && point) {
      setPoints((prev) =>
      prev.map((p) =>
      p.id === point.id ?
      { ...p, status: "deborde", fillLevel: Math.max(p.fillLevel, 96) } :
      p
      )
      );
    }
    pushAlert({
      type: input.type === "debordement" ? "debordement" : "info",
      title: "Nouveau signalement",
      message: `${report.pointName} — ${labelReportType(report.type)} (${report.priority}).`
    });
  };

  const setReportStatus: AppStoreValue["setReportStatus"] = (id, status) => {
    setReports((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
  };

  const advanceRoute: AppStoreValue["advanceRoute"] = (id, status) => {
    setRoutes((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
    if (status === "terminee") {
      const route = routes.find((r) => r.id === id);
      if (route) {
        setPoints((prev) =>
        prev.map((p) =>
        route.pointIds.includes(p.id) ?
        {
          ...p,
          fillLevel: 0,
          status: "ok",
          lastCollected: new Date().toISOString()
        } :
        p
        )
        );
        pushAlert({
          type: "collecte",
          title: "Tournée terminée",
          message: `${route.name} — ${route.pointIds.length} point(s) collecté(s), ${route.co2SavedKg} kg CO₂ évités.`
        });
      }
    }
  };

  const markAlertRead: AppStoreValue["markAlertRead"] = (id) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, read: true } : a));
  };

  const markAllAlertsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const value = useMemo<AppStoreValue>(
    () => ({
      points,
      routes,
      reports,
      alerts,
      addPoint,
      setPointStatus,
      collectPoint,
      addReport,
      setReportStatus,
      advanceRoute,
      markAlertRead,
      markAllAlertsRead,
      pushAlert
    }),
    [points, routes, reports, alerts]
  );

  return (
    <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>);

}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}

// ---- Label helpers (shared) ----
export function labelWaste(t: WasteType): string {
  return {
    menager: "Ménager",
    recyclable: "Recyclable",
    verre: "Verre",
    medical: "Médical",
    industriel: "Industriel"
  }[t];
}

export function labelReportType(t: Report["type"]): string {
  return {
    debordement: "Débordement",
    "bac-casse": "Bac cassé",
    "depot-sauvage": "Dépôt sauvage",
    "acces-bloque": "Accès bloqué"
  }[t];
}

export function statusColor(s: PointStatus): {bg: string;text: string;dot: string;label: string;} {
  switch (s) {
    case "ok":
      return { bg: "bg-forest-100", text: "text-forest-700", dot: "#3a7d44", label: "OK" };
    case "plein":
      return { bg: "bg-lime-100", text: "text-lime-600", dot: "#88ab33", label: "Plein" };
    case "deborde":
      return { bg: "bg-orange-100", text: "text-amber-warm", dot: "#d98324", label: "Débordé" };
    case "hors-service":
      return { bg: "bg-gray-200", text: "text-ink-soft", dot: "#7b857f", label: "Hors-service" };
  }
}

export { statusFromFill };