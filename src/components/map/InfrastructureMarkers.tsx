"use client";

import { Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import { INFRASTRUCTURE } from "@/lib/jakarta-data";
import { useRiskStore } from "@/store/useRiskStore";
import { Cross, Zap } from "lucide-react";
import { renderToString } from "react-dom/server";

export function InfrastructureMarkers() {
  const isVisible = useRiskStore((state) => state.layers.infrastructure);

  if (!isVisible) return null;

  return (
    <>
      {INFRASTRUCTURE.map((item) => {
        const isAtRisk = item.status === 'at-risk';
        const color = item.type === 'hospital' ? '#ef4444' : '#eab308';
        
        const icon = L.divIcon({
          className: "infra-marker",
          html: `
            <div class="relative flex items-center justify-center">
              ${isAtRisk ? `<div class="absolute w-8 h-8 rounded-full bg-red-500/20 animate-ping"></div>` : ''}
              <div class="w-6 h-6 rounded bg-background border-2 border-[${color}] flex items-center justify-center shadow-lg">
                <div class="text-[${color}]">
                  ${item.type === 'hospital' ? '+' : '⚡'}
                </div>
              </div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        return (
          <Marker key={item.id} position={item.position} icon={icon}>
            <Tooltip direction="top" offset={[0, -10]} className="leaflet-custom-tooltip">
              <div className="glass-panel p-2 rounded-lg text-[10px] min-w-[120px] border-none shadow-xl">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-white/80 font-bold uppercase">{item.name}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${isAtRisk ? 'bg-danger animate-pulse' : 'bg-safe'}`} />
                  </div>
                  <div className="text-white/40 capitalize">{item.type} • {item.status.replace('-', ' ')}</div>
                </div>
              </div>
            </Tooltip>
          </Marker>
        );
      })}
    </>
  );
}
