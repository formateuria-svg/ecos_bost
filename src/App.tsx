import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppStoreProvider } from "./context/AppStore";
import { Landing } from "./pages/Landing";
import { AppLayout } from "./components/app/AppLayout";
import { Dashboard } from "./pages/app/Dashboard";
import { MapView } from "./pages/app/MapView";
import { RoutesPage } from "./pages/app/RoutesPage";
import { CollectionPointsPage } from "./pages/app/CollectionPointsPage";
import { ReportsPage } from "./pages/app/ReportsPage";
import { RecyclingPage } from "./pages/app/RecyclingPage";
import { QRCodesPage } from "./pages/app/QRCodesPage";
import { AlertsPage } from "./pages/app/AlertsPage";

export function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="carte" element={<MapView />} />
            <Route path="tournees" element={<RoutesPage />} />
            <Route path="points" element={<CollectionPointsPage />} />
            <Route path="signalements" element={<ReportsPage />} />
            <Route path="recyclage" element={<RecyclingPage />} />
            <Route path="qr-codes" element={<QRCodesPage />} />
            <Route path="alertes" element={<AlertsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStoreProvider>);

}