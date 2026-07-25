import React, { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  AlertTriangleIcon,
  BellIcon,
  CalendarClockIcon,
  LayoutDashboardIcon,
  LeafIcon,
  MapIcon,
  MapPinIcon,
  MenuIcon,
  QrCodeIcon,
  RecycleIcon,
  XIcon } from
"lucide-react";
import { useAppStore } from "../../context/AppStore";

const nav = [
{ to: "/app", label: "Tableau de bord", icon: LayoutDashboardIcon, end: true },
{ to: "/app/carte", label: "Carte interactive", icon: MapIcon },
{ to: "/app/tournees", label: "Tournées", icon: CalendarClockIcon },
{ to: "/app/points", label: "Points de collecte", icon: MapPinIcon },
{ to: "/app/signalements", label: "Signalements", icon: AlertTriangleIcon },
{ to: "/app/recyclage", label: "Statistiques", icon: RecycleIcon },
{ to: "/app/qr-codes", label: "QR Codes", icon: QrCodeIcon },
{ to: "/app/alertes", label: "Alertes", icon: BellIcon }];


export function AppLayout() {
  const [open, setOpen] = useState(false);
  const { alerts } = useAppStore();
  const unread = alerts.filter((a) => !a.read).length;
  const { pathname } = useLocation();

  const pageTitle =
  nav.find((n) => n.end ? pathname === n.to : pathname.startsWith(n.to))?.label ??
  "Tableau de bord";

  return (
    <div className="flex min-h-screen w-full bg-sand-50">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-sand-200 bg-white transition-transform lg:static lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"}`
        }>
        
        <div className="flex h-16 items-center justify-between border-b border-sand-200 px-5">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-600 text-white">
              <LeafIcon className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-600 text-forest-800">
              EcoCollect
            </span>
          </Link>
          <button
            className="rounded-lg p-1.5 text-ink-soft lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Fermer le menu">
            
            <XIcon className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {nav.map((n) =>
          <NavLink
            key={n.to}
            to={n.to}
            end={n.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
            `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
            isActive ?
            "bg-forest-600 text-white" :
            "text-ink-soft hover:bg-forest-50 hover:text-forest-700"}`

            }>
            
              <span className="flex items-center gap-3">
                <n.icon className="h-5 w-5" />
                {n.label}
              </span>
              {n.to === "/app/alertes" && unread > 0 &&
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-warm px-1.5 text-xs font-600 text-white">
                  {unread}
                </span>
            }
            </NavLink>
          )}
        </nav>
        <div className="mx-3 mt-4 rounded-xl bg-forest-50 p-4">
          <p className="text-sm font-600 text-forest-800">Plan Pro</p>
          <p className="mt-1 text-xs text-ink-soft">
            Points illimités & tournées automatiques.
          </p>
          <Link
            to="/#tarifs"
            className="mt-3 inline-block text-xs font-600 text-forest-600 hover:underline">
            
            Gérer l'abonnement →
          </Link>
        </div>
      </aside>

      {open &&
      <div
        className="fixed inset-0 z-30 bg-ink/30 lg:hidden"
        onClick={() => setOpen(false)}
        aria-hidden />

      }

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-sand-200 bg-sand-50/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-forest-700 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu">
              
              <MenuIcon className="h-5 w-5" />
            </button>
            <h1 className="font-display text-lg font-600 text-forest-900 sm:text-xl">
              {pageTitle}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/app/alertes"
              className="relative rounded-lg p-2 text-ink-soft hover:bg-forest-50"
              aria-label="Alertes">
              
              <BellIcon className="h-5 w-5" />
              {unread > 0 &&
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-warm" />
              }
            </Link>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-600 text-sm font-600 text-white">
                CM
              </span>
              <div className="hidden text-sm sm:block">
                <p className="font-600 leading-tight text-forest-800">Camille Morel</p>
                <p className="text-xs leading-tight text-ink-faint">Ville de Lyon</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>);

}