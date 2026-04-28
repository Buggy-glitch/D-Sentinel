"use client";

import { Polygon, Tooltip } from "react-leaflet";
import { HISTORICAL_EXTENTS } from "@/lib/jakarta-data";
import { useRiskStore } from "@/store/useRiskStore";

export function HistoricalOverlays() {
  const isVisible = useRiskStore((state) => state.layers.historical);

  if (!isVisible) return null;

  return (
    <>
      {HISTORICAL_EXTENTS.map((extent) => (
        <Polygon
          key={extent.id}
          positions={extent.coordinates as [number, number][][]}
          pathOptions={{
            color: "#64748b",
            weight: 2,
            opacity: 0.5,
            fillColor: "#64748b",
            fillOpacity: 0.15,
            dashArray: "10, 10",
          }}
        >
          <Tooltip sticky direction="center" className="leaflet-custom-tooltip">
            <div className="glass-panel p-2 rounded text-[10px] font-bold text-white/60 italic">
              HISTORICAL: {extent.name}
            </div>
          </Tooltip>
        </Polygon>
      ))}
    </>
  );
}
