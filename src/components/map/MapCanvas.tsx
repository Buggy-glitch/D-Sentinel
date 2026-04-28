"use client";

import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

import { HeatmapLayer } from "./HeatmapLayer";
import { RouteOverlay } from "./RouteOverlay";
import { SensorNode } from "./SensorNode";
import { RegionOverlays } from "./RegionOverlays";
import { InfrastructureMarkers } from "./InfrastructureMarkers";
import { HistoricalOverlays } from "./HistoricalOverlays";
import { LayerControl } from "./LayerControl";
import { useRiskStore, SENSOR_NODES } from "@/store/useRiskStore";

export default function MapCanvas() {
  const [mounted, setMounted] = useState(false);
  const { timeRange, updateHeartbeat, activeView } = useRiskStore();

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(updateHeartbeat, 5000);
    return () => clearInterval(interval);
  }, [updateHeartbeat]);

  if (!mounted) return <div className="w-full h-full bg-background" />;

  const JAKARTA_CENTER: [number, number] = [-6.2088, 106.8456];
  const multi = { now: 1, "24h": 1.4, "48h": 1.8, "72h": 2.2 }[timeRange];
  const isRiskMap = activeView === 'risk-map';

  return (
    <div className="w-full h-full relative" id="map-parent">
      <MapContainer
        key="dsentinel-jakarta-map"
        center={JAKARTA_CENTER}
        zoom={12}
        zoomControl={false}
        className="w-full h-full h-screen"
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
        />
        
        <HeatmapLayer />
        
        {isRiskMap && (
          <>
            <RegionOverlays />
            <InfrastructureMarkers />
            <HistoricalOverlays />
            <RouteOverlay />
          </>
        )}
        
        {/* Dynamic Sensor Nodes sync with Sidebar */}
        {SENSOR_NODES.map(node => {
          const val = Number((node.baseWaterLevel * multi).toFixed(1));
          let status: "active" | "warning" | "alert" = "active";
          
          if (node.id === "JAKARTA_WEST_02") {
            if (timeRange === "24h") status = "warning";
            else if (timeRange === "48h" || timeRange === "72h") status = "alert";
          } else if (node.id === "JAKARTA_CENTRAL_04") {
            if (timeRange === "48h" || timeRange === "72h") status = "warning";
            else if (multi > node.statusThresholds.alert) status = "alert";
            else if (multi > node.statusThresholds.warning) status = "warning";
          } else {
            if (multi > node.statusThresholds.alert) status = "alert";
            else if (multi > node.statusThresholds.warning) status = "warning";
          }

          return (
            <SensorNode 
              key={node.id}
              position={node.position} 
              status={status} 
              label={node.name} 
              waterLevel={val} 
            />
          );
        })}

        <ZoomControl position="bottomright" />
      </MapContainer>

      {isRiskMap && <LayerControl />}
    </div>
  );
}
