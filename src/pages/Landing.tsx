import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangleIcon,
  BellIcon,
  BuildingIcon,
  CalendarClockIcon,
  CheckIcon,
  CloudIcon,
  FactoryIcon,
  LeafIcon,
  MapIcon,
  QrCodeIcon,
  RecycleIcon,
  SparklesIcon,
  StethoscopeIcon,
  TruckIcon } from
"lucide-react";
import { Navbar } from "../components/marketing/Navbar";
import { Footer } from "../components/marketing/Footer";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }
  })
};

const clients = [
{ icon: BuildingIcon, title: "Municipalités", desc: "Pilotez la propreté urbaine et vos engagements écologiques." },
{ icon: TruckIcon, title: "Sociétés de nettoyage", desc: "Optimisez vos tournées et prouvez la qualité de service." },
{ icon: FactoryIcon, title: "Industries", desc: "Tracez vos flux de déchets et vos obligations réglementaires." },
{ icon: StethoscopeIcon, title: "Hôpitaux", desc: "Gérez les déchets médicaux avec sécurité et traçabilité." }];


const features = [
{ icon: MapPinFallback, title: "Déclaration des points", desc: "Ajoutez et cartographiez vos points de collecte en quelques secondes." },
{ icon: CalendarClockIcon, title: "Tournées automatiques", desc: "Planification optimisée selon le remplissage et les priorités." },
{ icon: MapIcon, title: "Carte interactive", desc: "Visualisez en temps réel l'état de chaque bac sur la carte." },
{ icon: QrCodeIcon, title: "QR Code sur les bacs", desc: "Chaque bac est identifiable et scannable par les citoyens." },
{ icon: AlertTriangleIcon, title: "Signalement des débordements", desc: "Alertes instantanées et priorisation des interventions." },
{ icon: RecycleIcon, title: "Statistiques de recyclage", desc: "Suivez vos volumes et taux de valorisation par filière." },
{ icon: BellIcon, title: "Alertes de collecte", desc: "Notifications automatiques pour ne jamais rater une collecte." },
{ icon: CloudIcon, title: "Tableau de bord CO₂ évité", desc: "Mesurez l'impact carbone évité de vos opérations." }];


function MapPinFallback(props: React.SVGProps<SVGSVGElement>) {
  return <MapIcon {...props} />;
}

const plans = [
{
  name: "Essentiel",
  price: "149",
  period: "/ mois",
  tagline: "Pour les PME et prestataires",
  features: ["Jusqu'à 25 points de collecte", "Carte interactive", "Signalements & alertes", "Statistiques de base"],
  highlighted: false
},
{
  name: "Pro",
  price: "399",
  period: "/ mois",
  tagline: "Pour les sociétés de collecte",
  features: ["Points illimités", "Tournées automatiques", "QR codes sur les bacs", "Tableau de bord CO₂", "Support prioritaire"],
  highlighted: true
},
{
  name: "Collectivité",
  price: "Sur devis",
  period: "",
  tagline: "Licences municipalités & B2G",
  features: ["Multi-services & multi-sites", "API & intégrations", "Rapports réglementaires", "Accompagnement dédié"],
  highlighted: false
}];


export function Landing() {
  return (
    <div className="w-full bg-sand-50">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}>
            
            <Badge className="bg-forest-100 text-forest-700" dot="#3a7d44">
              B2B + B2G · Gestion intelligente des déchets
            </Badge>
            <h1 className="mt-5 font-display text-4xl font-600 leading-tight text-forest-900 sm:text-5xl lg:text-6xl">
              Reprenez le contrôle de vos{" "}
              <span className="text-lime-600">déchets</span> et de votre{" "}
              <span className="text-forest-600">impact</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              EcoCollect Pro donne aux entreprises, collectivités et prestataires
              une visibilité complète sur les tournées, les volumes et le
              recyclage — en temps réel, sur une seule plateforme.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="link" to="/app" size="lg">
                Accéder au tableau de bord
              </Button>
              <Button as="a" href="#fonctionnalites" variant="outline" size="lg">
                Découvrir les fonctionnalités
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-ink-faint">
              <span className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-forest-500" /> Sans engagement</span>
              <span className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-forest-500" /> Mise en route en 48h</span>
              <span className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-forest-500" /> Données hébergées en France</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative">
            
            <img
              src="/23d53e38-c019-4b02-adfa-de7bf31d9f32.jpg"
              alt="Camion de collecte électrique dans une rue arborée"
              className="w-full rounded-2xl object-cover shadow-soft" />
            
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-sand-200 bg-white p-4 shadow-card sm:block">
              <p className="text-xs font-medium text-ink-faint">CO₂ évité ce mois</p>
              <p className="font-display text-2xl font-600 text-forest-700">5 910 kg</p>
              <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-lime-600">
                <LeafIcon className="h-3.5 w-3.5" /> +9,8% vs mois dernier
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-sand-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
          {[
          { value: "1 240+", label: "Points de collecte gérés" },
          { value: "-32%", label: "Kilomètres de tournées" },
          { value: "68%", label: "Taux de recyclage moyen" },
          { value: "42 t", label: "CO₂ évité / mois" }].
          map((s) =>
          <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-600 text-forest-700 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-ink-faint">{s.label}</p>
            </div>
          )}
        </div>
      </section>

      {/* PROBLEME */}
      <section id="probleme" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge className="bg-orange-100 text-amber-warm">Le problème</Badge>
            <h2 className="mt-4 font-display text-3xl font-600 text-forest-900 sm:text-4xl">
              Peu de visibilité sur les tournées, les volumes et le recyclage.
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Les entreprises, collectivités et prestataires de collecte pilotent
              encore leurs déchets à l'aveugle : tournées non optimisées, bacs qui
              débordent, données de recyclage éparpillées et impact carbone
              impossible à prouver.
            </p>
            <ul className="mt-6 space-y-3">
              {[
              "Bacs qui débordent sans alerte préventive",
              "Tournées inefficaces et kilomètres inutiles",
              "Aucune preuve chiffrée du recyclage et du CO₂ évité"].
              map((p) =>
              <li key={p} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-amber-warm">
                    <AlertTriangleIcon className="h-3.5 w-3.5" />
                  </span>
                  {p}
                </li>
              )}
            </ul>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-8 shadow-card">
            <p className="font-display text-xl font-600 text-forest-800">La solution EcoCollect Pro</p>
            <div className="mt-6 grid gap-4">
              {[
              { icon: MapIcon, t: "Tout est cartographié", d: "Chaque bac, chaque point, en temps réel." },
              { icon: CalendarClockIcon, t: "Tournées optimisées", d: "L'IA planifie selon le remplissage réel." },
              { icon: RecycleIcon, t: "Impact mesuré", d: "Recyclage et CO₂ évité, chiffrés et exportables." }].
              map((x) =>
              <div key={x.t} className="flex items-start gap-4 rounded-xl bg-forest-50 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-600 text-white">
                    <x.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-600 text-forest-800">{x.t}</p>
                    <p className="text-sm text-ink-soft">{x.d}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="bg-forest-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="bg-forest-100 text-forest-700">Pour qui ?</Badge>
            <h2 className="mt-4 font-display text-3xl font-600 text-forest-900 sm:text-4xl">
              Conçu pour tous les acteurs du déchet
            </h2>
            <p className="mt-3 text-lg text-ink-soft">
              Une plateforme, quatre métiers. B2B pour les entreprises, B2G pour
              les collectivités.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((c, i) =>
            <motion.div
              key={c.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card transition-shadow hover:shadow-soft">
              
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-100 text-forest-700">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-600 text-lg text-forest-800">{c.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{c.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* FONCTIONNALITES */}
      <section id="fonctionnalites" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge className="bg-lime-100 text-lime-600">
            <SparklesIcon className="h-3.5 w-3.5" /> Fonctionnalités
          </Badge>
          <h2 className="mt-4 font-display text-3xl font-600 text-forest-900 sm:text-4xl">
            Tout ce qu'il faut pour une collecte intelligente
          </h2>
          <p className="mt-3 text-lg text-ink-soft">
            De la déclaration d'un point jusqu'à la preuve d'impact carbone.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) =>
          <motion.div
            key={f.title}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            className="group rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
            
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-600 text-white transition-transform group-hover:scale-105">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-600 text-forest-800">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{f.desc}</p>
            </motion.div>
          )}
        </div>
        <div className="mt-10 text-center">
          <Button as="link" to="/app" size="lg">
            Essayer toutes les fonctionnalités
          </Button>
        </div>
      </section>

      {/* TARIFS / VALEUR */}
      <section id="tarifs" className="bg-forest-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="bg-forest-100 text-forest-700">Valeur économique</Badge>
            <h2 className="mt-4 font-display text-3xl font-600 text-forest-900 sm:text-4xl">
              Abonnement mensuel & licences collectivités
            </h2>
            <p className="mt-3 text-lg text-ink-soft">
              Un modèle simple et prévisible. Rentabilisé dès la première
              optimisation de tournée.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((p) =>
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-8 shadow-card ${
              p.highlighted ?
              "border-forest-600 bg-forest-800 text-sand-50" :
              "border-sand-200 bg-white"}`
              }>
              
                {p.highlighted &&
              <span className="absolute -top-3 left-8 rounded-full bg-lime-400 px-3 py-1 text-xs font-600 text-forest-800">
                    Le plus choisi
                  </span>
              }
                <p className={`font-display text-xl font-600 ${p.highlighted ? "text-white" : "text-forest-800"}`}>
                  {p.name}
                </p>
                <p className={`mt-1 text-sm ${p.highlighted ? "text-sand-200/80" : "text-ink-faint"}`}>
                  {p.tagline}
                </p>
                <div className="mt-6 flex items-end gap-1">
                  <span className={`font-display text-4xl font-600 ${p.highlighted ? "text-white" : "text-forest-800"}`}>
                    {p.price === "Sur devis" ? p.price : `${p.price}€`}
                  </span>
                  <span className={`pb-1 text-sm ${p.highlighted ? "text-sand-200/80" : "text-ink-faint"}`}>
                    {p.period}
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) =>
                <li key={f} className={`flex items-start gap-2 text-sm ${p.highlighted ? "text-sand-100" : "text-ink-soft"}`}>
                      <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlighted ? "text-lime-300" : "text-forest-500"}`} />
                      {f}
                    </li>
                )}
                </ul>
                <div className="mt-8">
                  {p.name === "Collectivité" ?
                <Button as="a" href="mailto:contact@ecocollect.pro?subject=Demande%20de%20devis%20collectivit%C3%A9" variant={p.highlighted ? "secondary" : "outline"} className="w-full">
                      Demander un devis
                    </Button> :

                <Button as="link" to="/app" variant={p.highlighted ? "secondary" : "outline"} className="w-full">
                      Démarrer maintenant
                    </Button>
                }
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img
          src="/6fa2cba6-ef25-40ce-bc9a-541c5fd21f16.jpg"
          alt="Vue aérienne d'un quartier durable"
          className="absolute inset-0 h-full w-full object-cover" />
        
        <div className="absolute inset-0 bg-forest-900/80" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-600 text-white sm:text-4xl">
            Prêt à rendre votre collecte plus propre et plus rentable ?
          </h2>
          <p className="mt-4 text-lg text-sand-100/90">
            Rejoignez les collectivités et entreprises qui pilotent déjà leurs
            déchets avec EcoCollect Pro.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button as="link" to="/app" variant="secondary" size="lg">
              Accéder au tableau de bord
            </Button>
            <Button as="a" href="mailto:contact@ecocollect.pro" variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
              Parler à un expert
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

}