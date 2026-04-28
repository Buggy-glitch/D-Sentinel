"use client";

import { Polygon, Tooltip, useMap } from "react-leaflet";
import { JAKARTA_REGIONS } from "@/lib/jakarta-data";
import { useRiskStore } from "@/store/useRiskStore";
import { useState } from "react";

export function RegionOverlays() {
  const { setSelectedRegion, selectedRegion, layers } = useRiskStore();
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  return (
    <>
      {JAKARTA_REGIONS.map((region) => {
        const isSelected = selectedRegion === region.id;
        const isHovered = hoveredRegion === region.id;
        const showVulnerability = layers.vulnerability;

        // Color logic: if vulnerability mode is on, use a red-to-safe scale
        const vulnColor = region.vulnerability > 70 ? '#ef4444' : region.vulnerability > 40 ? '#f59e0b' : '#10b981';
        const displayColor = showVulnerability ? vulnColor : region.color;

        return (
          <Polygon
            key={region.id}
            positions={region.coordinates}
            pathOptions={{
              color: displayColor,
              weight: isSelected || isHovered ? 3 : 1,
              opacity: showVulnerability ? 0.6 : 0.8,
              fillColor: displayColor,
              fillOpacity: showVulnerability 
                ? (region.vulnerability / 100) * 0.4 
                : (isSelected ? 0.3 : isHovered ? 0.2 : 0.1),
              dashArray: isSelected ? '5, 5' : undefined,
            }}
            eventHandlers={{
              mouseover: () => setHoveredRegion(region.id),
              mouseout: () => setHoveredRegion(null),
              click: () => {
                setSelectedRegion(isSelected ? null : region.id);
              },
            }}
          >
            <Tooltip sticky direction="center" opacity={1} className="leaflet-custom-tooltip">
              <div className="glass-panel p-2 rounded text-[10px] flex flex-col gap-1 border-none min-w-[100px]">
                <div className="text-white font-bold uppercase tracking-widest">{region.name}</div>
                {showVulnerability && (
                  <>
                    <div className="h-[1px] bg-white/10 my-1" />
                    <div className="flex justify-between text-white/60">
                      <span>Vulnerability</span>
                      <span className="text-white">{region.vulnerability}%</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                      <span>Density</span>
                      <span className="text-white">{region.populationDensity.toLocaleString()}</span>
                    </div>
                  </>
                )}
              </div>
            </Tooltip>
          </Polygon>
        );
      })}
    </>
  );
}
