"use client";

import { Marker, Tooltip } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";

interface SensorNodeProps {
  position: [number, number];
  status: "active" | "warning" | "alert";
  label: string;
  waterLevel: number;
}

export function SensorNode({ position, status, label, waterLevel }: SensorNodeProps) {
  const [icon, setIcon] = useState<L.DivIcon | null>(null);

  useEffect(() => {
    const color = {
      active: "#00FF9C",
      warning: "#FFC857",
      alert: "#FF3B3B",
    }[status];

    const shadow = {
        active: "rgba(0, 255, 156, 0.4)",
        warning: "rgba(255, 200, 87, 0.4)",
        alert: "rgba(255, 59, 59, 0.4)",
      }[status];

    const markerIcon = L.divIcon({
      className: "custom-marker",
      html: `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-6 h-6 rounded-full bg-[${color}] opacity-20 animate-ping"></div>
          <div class="w-4 h-4 rounded-sm rotate-45 bg-[${color}] border border-white/20 shadow-[0_0_10px_${shadow}]"></div>
        </div>
      `,
      iconSize: [24, 24],
    });
    setIcon(markerIcon);
  }, [status]);

  if (!icon) return null;

  return (
    <Marker position={position} icon={icon}>
      <Tooltip 
        direction="top" 
        offset={[0, -10]} 
        opacity={1} 
        className="leaflet-custom-tooltip"
      >
        <div className="glass-panel p-3 rounded-lg text-xs min-w-[150px] border-none shadow-2xl">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-white/80 font-bold uppercase tracking-tight">{label}</span>
              <span className={`w-2 h-2 rounded-full ${
                status === 'active' ? 'bg-safe' : status === 'warning' ? 'bg-warning' : 'bg-danger'
              }`} />
            </div>
            <div className="h-[1px] bg-white/10" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              <span className="text-white/40">Water Level</span>
              <span className="text-white font-mono text-right font-bold">{waterLevel}m</span>
              <span className="text-white/40">Status</span>
              <span className="text-white text-right capitalize font-bold">{status}</span>
            </div>
          </div>
        </div>
      </Tooltip>
    </Marker>
  );
}
