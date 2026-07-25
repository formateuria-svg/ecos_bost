import {
  AppAlert,
  CollectionPoint,
  CollectionRoute,
  MonthlyStat,
  Report } from
"./types";

// Centered on Lyon, France for a realistic map
export const CITY_CENTER: [number, number] = [45.764, 4.8357];

export const initialPoints: CollectionPoint[] = [
{
  id: "PT-1042",
  name: "Place Bellecour",
  address: "Place Bellecour, 69002 Lyon",
  lat: 45.7578,
  lng: 4.8320,
  wasteType: "menager",
  status: "plein",
  fillLevel: 82,
  binCount: 6,
  lastCollected: "2026-07-22T06:30:00Z",
  qrCode: "ECO-1042-BLC"
},
{
  id: "PT-1043",
  name: "Halles Paul Bocuse",
  address: "102 Cr Lafayette, 69003 Lyon",
  lat: 45.7640,
  lng: 4.8520,
  wasteType: "recyclable",
  status: "ok",
  fillLevel: 41,
  binCount: 8,
  lastCollected: "2026-07-24T05:15:00Z",
  qrCode: "ECO-1043-HPB"
},
{
  id: "PT-1044",
  name: "Hôpital Édouard Herriot",
  address: "5 Pl. d'Arsonval, 69003 Lyon",
  lat: 45.7455,
  lng: 4.8710,
  wasteType: "medical",
  status: "deborde",
  fillLevel: 97,
  binCount: 4,
  lastCollected: "2026-07-21T04:00:00Z",
  qrCode: "ECO-1044-EDH"
},
{
  id: "PT-1045",
  name: "Parc de la Tête d'Or",
  address: "Bd du 11 Novembre 1918, 69006 Lyon",
  lat: 45.7772,
  lng: 4.8520,
  wasteType: "recyclable",
  status: "ok",
  fillLevel: 28,
  binCount: 10,
  lastCollected: "2026-07-24T06:00:00Z",
  qrCode: "ECO-1045-TDO"
},
{
  id: "PT-1046",
  name: "Zone Industrielle Gerland",
  address: "Av. Tony Garnier, 69007 Lyon",
  lat: 45.7280,
  lng: 4.8290,
  wasteType: "industriel",
  status: "plein",
  fillLevel: 76,
  binCount: 12,
  lastCollected: "2026-07-23T07:45:00Z",
  qrCode: "ECO-1046-ZIG"
},
{
  id: "PT-1047",
  name: "Vieux Lyon - Saint-Jean",
  address: "Pl. Saint-Jean, 69005 Lyon",
  lat: 45.7605,
  lng: 4.8270,
  wasteType: "verre",
  status: "ok",
  fillLevel: 53,
  binCount: 5,
  lastCollected: "2026-07-23T05:30:00Z",
  qrCode: "ECO-1047-VLS"
},
{
  id: "PT-1048",
  name: "Croix-Rousse Marché",
  address: "Bd de la Croix-Rousse, 69004 Lyon",
  lat: 45.7745,
  lng: 4.8320,
  wasteType: "menager",
  status: "hors-service",
  fillLevel: 0,
  binCount: 7,
  lastCollected: "2026-07-20T06:00:00Z",
  qrCode: "ECO-1048-CRM"
},
{
  id: "PT-1049",
  name: "Gare Part-Dieu",
  address: "Pl. Charles Béraudier, 69003 Lyon",
  lat: 45.7605,
  lng: 4.8595,
  wasteType: "recyclable",
  status: "plein",
  fillLevel: 88,
  binCount: 14,
  lastCollected: "2026-07-22T04:45:00Z",
  qrCode: "ECO-1049-GPD"
}];


export const initialRoutes: CollectionRoute[] = [
{
  id: "TR-2201",
  name: "Tournée Centre-Ville Matin",
  driver: "Karim Benali",
  vehicle: "Camion électrique #E-04",
  date: "2026-07-25T05:00:00Z",
  status: "en-cours",
  pointIds: ["PT-1042", "PT-1047", "PT-1043"],
  distanceKm: 14.2,
  durationMin: 95,
  co2SavedKg: 38
},
{
  id: "TR-2202",
  name: "Tournée Médical Prioritaire",
  driver: "Sophie Marchand",
  vehicle: "Camion frigo #F-01",
  date: "2026-07-25T06:30:00Z",
  status: "planifiee",
  pointIds: ["PT-1044"],
  distanceKm: 8.5,
  durationMin: 40,
  co2SavedKg: 12
},
{
  id: "TR-2203",
  name: "Tournée Nord Recyclage",
  driver: "Lucas Fontaine",
  vehicle: "Camion électrique #E-07",
  date: "2026-07-25T07:00:00Z",
  status: "planifiee",
  pointIds: ["PT-1045", "PT-1049", "PT-1048"],
  distanceKm: 19.8,
  durationMin: 120,
  co2SavedKg: 52
},
{
  id: "TR-2200",
  name: "Tournée Industrielle Sud",
  driver: "Amélie Roche",
  vehicle: "Poids lourd #P-02",
  date: "2026-07-24T05:00:00Z",
  status: "terminee",
  pointIds: ["PT-1046"],
  distanceKm: 22.1,
  durationMin: 75,
  co2SavedKg: 44
}];


export const initialReports: Report[] = [
{
  id: "SIG-8801",
  pointId: "PT-1044",
  pointName: "Hôpital Édouard Herriot",
  type: "debordement",
  priority: "haute",
  status: "en-cours",
  description: "Bac médical débordant sur la voie d'accès. Intervention urgente requise.",
  reportedBy: "Agent hospitalier",
  createdAt: "2026-07-24T09:12:00Z"
},
{
  id: "SIG-8802",
  pointId: "PT-1042",
  pointName: "Place Bellecour",
  type: "depot-sauvage",
  priority: "moyenne",
  status: "nouveau",
  description: "Dépôt sauvage d'encombrants à côté des bacs municipaux.",
  reportedBy: "Citoyen (QR code)",
  createdAt: "2026-07-24T14:40:00Z"
},
{
  id: "SIG-8800",
  pointId: "PT-1048",
  pointName: "Croix-Rousse Marché",
  type: "bac-casse",
  priority: "basse",
  status: "resolu",
  description: "Roue de bac cassée, remplacée par l'équipe maintenance.",
  reportedBy: "Équipe collecte",
  createdAt: "2026-07-20T11:00:00Z"
}];


export const initialAlerts: AppAlert[] = [
{
  id: "AL-01",
  type: "debordement",
  title: "Débordement critique",
  message: "PT-1044 Hôpital Édouard Herriot atteint 97% — collecte prioritaire déclenchée.",
  createdAt: "2026-07-24T09:15:00Z",
  read: false
},
{
  id: "AL-02",
  type: "collecte",
  title: "Collecte prévue demain",
  message: "Tournée Nord Recyclage planifiée à 07:00 (3 points).",
  createdAt: "2026-07-24T18:00:00Z",
  read: false
},
{
  id: "AL-03",
  type: "maintenance",
  title: "Bac hors-service",
  message: "PT-1048 Croix-Rousse Marché signalé hors-service.",
  createdAt: "2026-07-24T08:00:00Z",
  read: true
}];


export const monthlyStats: MonthlyStat[] = [
{ month: "Jan", recycle: 128, menager: 210, co2: 3400 },
{ month: "Fév", recycle: 142, menager: 205, co2: 3720 },
{ month: "Mar", recycle: 156, menager: 198, co2: 4100 },
{ month: "Avr", recycle: 171, menager: 190, co2: 4480 },
{ month: "Mai", recycle: 188, menager: 185, co2: 4920 },
{ month: "Juin", recycle: 205, menager: 178, co2: 5380 },
{ month: "Juil", recycle: 224, menager: 170, co2: 5910 }];


export const recyclingByType = [
{ name: "Recyclable", value: 224, color: "#3a7d44" },
{ name: "Verre", value: 96, color: "#a3c644" },
{ name: "Ménager", value: 170, color: "#88ab33" },
{ name: "Industriel", value: 64, color: "#265534" },
{ name: "Médical", value: 22, color: "#d98324" }];