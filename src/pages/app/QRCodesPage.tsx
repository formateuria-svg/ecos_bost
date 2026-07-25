import React, { useState } from "react";
import { DownloadIcon, QrCodeIcon, ScanLineIcon, XIcon } from "lucide-react";
import { useAppStore, labelWaste } from "../../context/AppStore";
import { CollectionPoint } from "../../data/types";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";

// Lightweight deterministic pseudo-QR (visual identifier) generated from the code string.
function QrGraphic({ value, size = 160 }: {value: string;size?: number;}) {
  const cells = 21;
  const cell = size / cells;
  let seed = 0;
  for (let i = 0; i < value.length; i++) seed = seed * 31 + value.charCodeAt(i) >>> 0;
  const rand = (n: number) => {
    seed = 1103515245 * (seed + n) + 12345 & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const isFinder = (r: number, c: number) => {
    const inBox = (br: number, bc: number) =>
    r >= br && r < br + 7 && c >= bc && c < bc + 7;
    return inBox(0, 0) || inBox(0, cells - 7) || inBox(cells - 7, 0);
  };
  const finderCell = (r: number, c: number) => {
    const local = (br: number, bc: number) => {
      const lr = r - br;
      const lc = c - bc;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };
    if (r < 7 && c < 7) return local(0, 0);
    if (r < 7 && c >= cells - 7) return local(0, cells - 7);
    if (r >= cells - 7 && c < 7) return local(cells - 7, 0);
    return false;
  };

  const rects: React.ReactNode[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      let fill = false;
      if (isFinder(r, c)) fill = finderCell(r, c);else
      fill = rand(r * cells + c) > 0.55;
      if (fill) {
        rects.push(
          <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill="#1a3826" />
        );
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`QR code ${value}`}>
      <rect width={size} height={size} fill="#fff" />
      {rects}
    </svg>);

}

export function QRCodesPage() {
  const { points } = useAppStore();
  const [active, setActive] = useState<CollectionPoint | null>(null);

  const download = (p: CollectionPoint) => {
    const svg = document.getElementById(`qr-${p.id}`);
    if (!svg) return;
    const data = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([data], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${p.qrCode}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600 text-white">
            <ScanLineIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-600 text-forest-800">QR Codes des bacs</h2>
            <p className="text-sm text-ink-faint">
              Chaque bac dispose d'un QR code unique. Les citoyens le scannent
              pour signaler un débordement ou consulter le calendrier de collecte.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((p) =>
        <div key={p.id} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-600 text-forest-800">{p.name}</p>
                <p className="text-xs text-ink-faint">{p.id}</p>
              </div>
              <Badge className="bg-forest-100 text-forest-700">{labelWaste(p.wasteType)}</Badge>
            </div>
            <div className="mt-4 flex justify-center rounded-xl bg-sand-50 p-4">
              <div id={`qr-${p.id}`}>
                <QrGraphic value={p.qrCode} />
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-xs text-ink-soft">{p.qrCode}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline" className="flex-1" onClick={() => setActive(p)}>
                <QrCodeIcon className="h-4 w-4" /> Agrandir
              </Button>
              <Button size="sm" variant="secondary" className="flex-1" onClick={() => download(p)}>
                <DownloadIcon className="h-4 w-4" /> SVG
              </Button>
            </div>
          </div>
        )}
      </div>

      {active &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" onClick={() => setActive(null)}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-soft" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-600 text-forest-800">{active.name}</h3>
              <button onClick={() => setActive(null)} className="rounded-lg p-1.5 text-ink-soft hover:bg-sand-100" aria-label="Fermer">
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex justify-center">
              <QrGraphic value={active.qrCode} size={220} />
            </div>
            <p className="mt-3 font-mono text-sm text-ink-soft">{active.qrCode}</p>
            <p className="mt-1 text-xs text-ink-faint">{active.address}</p>
            <Button className="mt-5 w-full" onClick={() => download(active)}>
              <DownloadIcon className="h-4 w-4" /> Télécharger le QR code
            </Button>
          </div>
        </div>
      }
    </div>);

}