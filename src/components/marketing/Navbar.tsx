import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LeafIcon, MenuIcon, XIcon } from "lucide-react";
import { Button } from "../ui/Button";

const navLinks = [
{ label: "Problème", href: "#probleme" },
{ label: "Clients", href: "#clients" },
{ label: "Fonctionnalités", href: "#fonctionnalites" },
{ label: "Tarifs", href: "#tarifs" }];


export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onLanding = pathname === "/";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sand-200 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-600 text-white">
            <LeafIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-600 text-forest-800">
            EcoCollect <span className="text-lime-600">Pro</span>
          </span>
        </Link>

        {onLanding &&
        <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) =>
          <a
            key={l.href}
            href={l.href}
            className="text-sm font-medium text-ink-soft transition-colors hover:text-forest-700">
            
                {l.label}
              </a>
          )}
          </nav>
        }

        <div className="hidden items-center gap-3 md:flex">
          <Button as="link" to="/app" variant="ghost" size="sm">
            Se connecter
          </Button>
          <Button as="link" to="/app" size="sm">
            Accéder au tableau de bord
          </Button>
        </div>

        <button
          className="rounded-lg p-2 text-forest-700 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}>
          
          {open ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open &&
      <div className="border-t border-sand-200 bg-sand-50 px-4 py-4 md:hidden">
          {onLanding &&
        <nav className="flex flex-col gap-1">
              {navLinks.map((l) =>
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-ink-soft hover:bg-forest-50">
            
                  {l.label}
                </a>
          )}
            </nav>
        }
          <div className="mt-3 flex flex-col gap-2">
            <Button as="link" to="/app" variant="outline" size="md">
              Se connecter
            </Button>
            <Button as="link" to="/app" size="md">
              Accéder au tableau de bord
            </Button>
          </div>
        </div>
      }
    </header>);

}