import React, { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { PlusIcon, XIcon, MapPinIcon, CheckIcon } from "lucide-react";
import { useAppStore, labelWaste, statusColor } from "../../context/AppStore";
import { WasteType } from "../../data/types";
import { CITY_CENTER } from "../../data/mockData";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

const wasteOptions: WasteType[] = ["menager", "recyclable", "verre", "medical", "industriel"];

export function CollectionPointsPage() {
  const { points, addPoint, collectPoint, setPointStatus } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [created, setCreated] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    address: "",
    wasteType: "menager" as WasteType,
    binCount: 4,
    lat: CITY_CENTER[0].toString(),
    lng: CITY_CENTER[1].toString()
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Nom requis";
    if (!form.address.trim()) e.address = "Adresse requise";
    if (isNaN(parseFloat(form.lat))) e.lat = "Latitude invalide";
    if (isNaN(parseFloat(form.lng))) e.lng = "Longitude invalide";
    if (form.binCount < 1) e.binCount = "Au moins 1 bac";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const p = addPoint({
      name: form.name.trim(),
      address: form.address.trim(),
      wasteType: form.wasteType,
      binCount: Number(form.binCount),
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng)
    });
    setCreated(p.name);
    setShowForm(false);
    setForm({
      name: "",
      address: "",
      wasteType: "menager",
      binCount: 4,
      lat: CITY_CENTER[0].toString(),
      lng: CITY_CENTER[1].toString()
    });
    setTimeout(() => setCreated(null), 4000);
  };

  return (
    <div className="space-y-6">
      {created &&
      <div className="flex items-center gap-2 rounded-xl border border-forest-200 bg-forest-50 px-4 py-3 text-sm text-forest-700">
          <CheckIcon className="h-4 w-4" />
          <strong>{created}</strong> a été déclaré et ajouté à la carte.
        </div>
      }

      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-600 text-forest-800">Points de collecte</h2>
          <p className="text-sm text-ink-faint">{points.length} points déclarés</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <PlusIcon className="h-4 w-4" /> Déclarer un point
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card">
        <div className="hidden grid-cols-12 gap-4 border-b border-sand-200 px-5 py-3 text-xs font-600 uppercase tracking-wide text-ink-faint sm:grid">
          <div className="col-span-4">Point</div>
          <div className="col-span-2">Type</div>
          <div className="col-span-2">Statut</div>
          <div className="col-span-2">Remplissage</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        {points.map((p) => {
          const sc = statusColor(p.status);
          return (
            <div
              key={p.id}
              className="grid grid-cols-1 gap-3 border-b border-sand-100 px-5 py-4 last:border-0 sm:grid-cols-12 sm:items-center sm:gap-4">
              
              <div className="col-span-4">
                <p className="font-600 text-forest-800">{p.name}</p>
                <p className="flex items-center gap-1 text-xs text-ink-faint">
                  <MapPinIcon className="h-3 w-3" /> {p.address}
                </p>
                <p className="text-xs text-ink-faint">
                  Dernière collecte : {format(new Date(p.lastCollected), "d MMM HH'h'mm", { locale: fr })}
                </p>
              </div>
              <div className="col-span-2 text-sm text-ink-soft">{labelWaste(p.wasteType)}</div>
              <div className="col-span-2">
                <Badge className={`${sc.bg} ${sc.text}`} dot={sc.dot}>
                  {sc.label}
                </Badge>
              </div>
              <div className="col-span-2">
                <div className="h-2 w-full overflow-hidden rounded-full bg-sand-200">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${p.fillLevel}%`, backgroundColor: sc.dot }} />
                  
                </div>
                <span className="text-xs text-ink-faint">{p.fillLevel}%</span>
              </div>
              <div className="col-span-2 flex gap-2 sm:justify-end">
                {p.status === "hors-service" ?
                <Button size="sm" variant="outline" onClick={() => setPointStatus(p.id, "ok")}>
                    Réactiver
                  </Button> :

                <Button size="sm" variant="outline" onClick={() => collectPoint(p.id)}>
                    Collecté
                  </Button>
                }
              </div>
            </div>);

        })}
      </div>

      {/* Modal */}
      {showForm &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-600 text-forest-800">
                Déclarer un point de collecte
              </h3>
              <button
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1.5 text-ink-soft hover:bg-sand-100"
              aria-label="Fermer">
              
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={submit} className="mt-5 space-y-4">
              <Field label="Nom du point" error={errors.name}>
                <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ex. Place de la Mairie"
                className="eco-input" />
              
              </Field>
              <Field label="Adresse" error={errors.address}>
                <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Ex. 12 rue de la République, 69001 Lyon"
                className="eco-input" />
              
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Type de déchet">
                  <select
                  value={form.wasteType}
                  onChange={(e) => setForm({ ...form, wasteType: e.target.value as WasteType })}
                  className="eco-input">
                  
                    {wasteOptions.map((w) =>
                  <option key={w} value={w}>{labelWaste(w)}</option>
                  )}
                  </select>
                </Field>
                <Field label="Nombre de bacs" error={errors.binCount}>
                  <input
                  type="number"
                  min={1}
                  value={form.binCount}
                  onChange={(e) => setForm({ ...form, binCount: Number(e.target.value) })}
                  className="eco-input" />
                
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Latitude" error={errors.lat}>
                  <input
                  value={form.lat}
                  onChange={(e) => setForm({ ...form, lat: e.target.value })}
                  className="eco-input" />
                
                </Field>
                <Field label="Longitude" error={errors.lng}>
                  <input
                  value={form.lng}
                  onChange={(e) => setForm({ ...form, lng: e.target.value })}
                  className="eco-input" />
                
                </Field>
              </div>
              <p className="text-xs text-ink-faint">
                Astuce : les coordonnées sont pré-remplies sur le centre-ville. Ajustez-les pour placer précisément le point.
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
                  Annuler
                </Button>
                <Button type="submit">Déclarer le point</Button>
              </div>
            </form>
          </div>
        </div>
      }

      <style>{`.eco-input{width:100%;border-radius:0.75rem;border:1px solid #e9e1cd;background:#faf8f2;padding:0.55rem 0.75rem;font-size:0.875rem;outline:none}.eco-input:focus{border-color:#5f9d63}`}</style>
    </div>);

}

function Field({
  label,
  error,
  children




}: {label: string;error?: string;children: React.ReactNode;}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-600 text-ink-soft">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-amber-warm">{error}</span>}
    </label>);

}