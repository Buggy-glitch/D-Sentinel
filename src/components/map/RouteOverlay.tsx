"use client";

import { useRiskStore } from "@/store/useRiskStore";
import { Polyline, Marker, Tooltip } from "react-leaflet";
import { useMemo } from "react";
import L from "leaflet";
import { Shield, Radio } from "lucide-react";

export function RouteOverlay() {
  const timeRange = useRiskStore((state) => state.timeRange);

  const routes = useMemo(() => {
    // Strategic evacuation routes pointing to high-ground/safe zones
    return [
      {
        name: "GBK Sanctuary",
        path: [[-6.13, 106.78], [-6.15, 106.79], [-6.18, 106.81], [-6.22, 106.80]]
      },
      {
        name: "Cipayung Haven",
        path: [[-6.24, 106.85], [-6.25, 106.86], [-6.27, 106.88], [-6.31, 106.90]]
      },
      {
        name: "Pondok Indah Shelter",
        path: [[-6.17, 106.73], [-6.19, 106.75], [-6.23, 106.76], [-6.26, 106.77]]
      },
    ];
  }, []);

  return (
    <>
      {routes.map((route, idx) => {
        const path = route.path;
        const startPos = path[0];
        const endPos = path[path.length - 1];

        // Custom Icon for Start (Origin / Danger Zone)
        const startIcon = L.divIcon({
          className: "route-start",
          html: `
            <div class="relative flex items-center justify-center">
              <div class="absolute w-6 h-6 bg-warning/30 rounded-full animate-ping"></div>
              <div class="w-4 h-4 bg-warning rounded-full border-2 border-white shadow-[0_0_10px_rgba(255,200,87,0.8)] flex items-center justify-center">
                <div class="w-1.5 h-1.5 bg-background rounded-full"></div>
              </div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        // Custom Icon for End (Safe Haven / Sanctuary)
        const endIcon = L.divIcon({
          className: "route-end",
          html: `
            <div class="relative flex items-center justify-center">
              <div class="absolute w-10 h-10 bg-safe/20 rounded-full animate-pulse"></div>
              <div class="w-8 h-8 bg-background border-2 border-safe rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,255,156,0.5)]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00FF9C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="m9 12 2 2 4-4"/>
                </svg>
              </div>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });

        return (
          <div key={idx}>
            <Polyline
              positions={path as [number, number][]}
              pathOptions={{
                color: "#00D1FF",
                weight: 3,
                dashArray: "10, 10",
                dashOffset: timeRange === "now" ? "0" : "5",
                opacity: 0.8,
              }}
            />
            {/* Start Marker */}
            <Marker position={startPos as [number, number]} icon={startIcon} />
            {/* End Marker */}
            <Marker position={endPos as [number, number]} icon={endIcon}>
              <Tooltip direction="top" offset={[0, -20]} className="leaflet-custom-tooltip">
                <div className="glass-panel px-3 py-1.5 rounded-lg text-xs font-bold text-safe uppercase tracking-widest border border-safe/30 shadow-[0_0_15px_rgba(0,255,156,0.2)]">
                  {route.name}
                </div>
              </Tooltip>
            </Marker>
          </div>
        );
      })}
    </>
  );
}
