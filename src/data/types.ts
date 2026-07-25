export type WasteType = "menager" | "recyclable" | "verre" | "medical" | "industriel";

export type PointStatus = "ok" | "plein" | "deborde" | "hors-service";

export interface CollectionPoint {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  wasteType: WasteType;
  status: PointStatus;
  fillLevel: number; // 0-100
  binCount: number;
  lastCollected: string; // ISO date
  qrCode: string;
}

export type ClientType = "municipalite" | "nettoyage" | "industrie" | "hopital";

export type RouteStatus = "planifiee" | "en-cours" | "terminee";

export interface CollectionRoute {
  id: string;
  name: string;
  driver: string;
  vehicle: string;
  date: string; // ISO
  status: RouteStatus;
  pointIds: string[];
  distanceKm: number;
  durationMin: number;
  co2SavedKg: number;
}

export type ReportPriority = "basse" | "moyenne" | "haute";
export type ReportStatus = "nouveau" | "en-cours" | "resolu";

export interface Report {
  id: string;
  pointId: string;
  pointName: string;
  type: "debordement" | "bac-casse" | "depot-sauvage" | "acces-bloque";
  priority: ReportPriority;
  status: ReportStatus;
  description: string;
  reportedBy: string;
  createdAt: string; // ISO
}

export type AlertType = "collecte" | "debordement" | "maintenance" | "info";

export interface AppAlert {
  id: string;
  type: AlertType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface MonthlyStat {
  month: string;
  recycle: number; // tonnes
  menager: number;
  co2: number; // kg évités
}