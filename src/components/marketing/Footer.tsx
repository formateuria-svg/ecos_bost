import React from "react";
import { Link } from "react-router-dom";
import { LeafIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-forest-800 text-sand-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-400 text-forest-800">
              <LeafIcon className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-600 text-white">
              EcoCollect Pro
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-sand-200/80">
            La plateforme intelligente de gestion des déchets pour les
            municipalités, industries et prestataires de collecte.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-600 uppercase tracking-wide text-lime-300">
            Plateforme
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-sand-200/80">
            <li><a href="#fonctionnalites" className="hover:text-white">Fonctionnalités</a></li>
            <li><a href="#tarifs" className="hover:text-white">Tarifs</a></li>
            <li><Link to="/app" className="hover:text-white">Tableau de bord</Link></li>
            <li><Link to="/app/carte" className="hover:text-white">Carte interactive</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-600 uppercase tracking-wide text-lime-300">
            Clients
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-sand-200/80">
            <li><a href="#clients" className="hover:text-white">Municipalités</a></li>
            <li><a href="#clients" className="hover:text-white">Sociétés de nettoyage</a></li>
            <li><a href="#clients" className="hover:text-white">Industries</a></li>
            <li><a href="#clients" className="hover:text-white">Hôpitaux</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-600 uppercase tracking-wide text-lime-300">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-sand-200/80">
            <li className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 text-lime-300" />
              <a href="mailto:contact@ecocollect.pro" className="hover:text-white">
                contact@ecocollect.pro
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 text-lime-300" />
              <a href="tel:+33472000000" className="hover:text-white">
                +33 4 72 00 00 00
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-lime-300" />
              <span>Lyon, France</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-sand-200/70 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} EcoCollect Pro. Tous droits réservés.</p>
          <p>Fait avec soin pour une ville plus propre 🌿</p>
        </div>
      </div>
    </footer>);

}