import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { CollectionPoint } from "../../data/types";
import { CITY_CENTER } from "../../data/mockData";
import { labelWaste, statusColor } from "../../context/AppStore";

function makeIcon(color: string) {
  return L.divIcon({
    className: "",
    html: `<div class="eco-marker" style="width:26px;height:26px;background:${color}"><div style="width:8px;height:8px;border-radius:9999px;background:#fff"></div></div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -14]
  });
}

interface Props {
  points: CollectionPoint[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  height?: string;
}

export function CollectionMap({ points, onSelect, height = "480px" }: Props) {
  return (
    <MapContainer
      center={CITY_CENTER}
      zoom={13}
      scrollWheelZoom
      style={{ height, width: "100%" }}>
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
      
      {points.map((p) => {
        const sc = statusColor(p.status);
        return (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={makeIcon(sc.dot)}
            eventHandlers={{ click: () => onSelect?.(p.id) }}>
            
            <Popup>
              <div className="min-w-[180px]">
                <p className="font-600 text-forest-800">{p.name}</p>
                <p className="text-xs text-ink-faint">{p.address}</p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="font-medium" style={{ color: sc.dot }}>
                    {sc.label}
                  </span>
                  <span className="text-ink-soft">{labelWaste(p.wasteType)}</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sand-200">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${p.fillLevel}%`, backgroundColor: sc.dot }} />
                  
                </div>
                <p className="mt-1 text-xs text-ink-faint">
                  Remplissage : {p.fillLevel}%
                </p>
              </div>
            </Popup>
          </Marker>);

      })}
    </MapContainer>);

}