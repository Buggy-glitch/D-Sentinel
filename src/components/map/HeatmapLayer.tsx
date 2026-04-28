"use client";

import { useRiskStore, SENSOR_NODES } from "@/store/useRiskStore";
import { useMap } from "react-leaflet";
import { useEffect, useMemo, useRef } from "react";
import L from "leaflet";

export function HeatmapLayer() {
  const timeRange = useRiskStore((state) => state.timeRange);
  const map = useMap();
  const layersRef = useRef<L.Circle[]>([]);

  // Mock heatmap data based on centralized SENSOR_NODES
  const data = useMemo(() => {
    const multipliers: Record<string, number> = {
      now: 1,
      "24h": 1.4,
      "48h": 1.8,
      "72h": 2.2,
    };

    const multiplier = multipliers[timeRange] || 1;

    return SENSOR_NODES.map((node) => ({
      pos: node.position,
      radius: (node.id === 'JAKARTA_NORTH_01' ? 2500 : 1500) * multiplier,
      risk: (node.baseWaterLevel / 8) * multiplier, // Scale risk based on water level
    }));
  }, [timeRange]);

  const getColor = (nodeId: string, risk: number) => {
    // Specific override for Kuningan Station as requested
    if (nodeId === 'JAKARTA_WEST_02') {
      if (timeRange === '24h') return "#FFC857"; // Yellow
      if (timeRange === '48h' || timeRange === '72h') return "#FF3B3B"; // Red
    }
    
    if (nodeId === 'JAKARTA_CENTRAL_04') {
      if (timeRange === '48h' || timeRange === '72h') return "#FFC857"; // Yellow
    }
    
    if (risk > 0.8) return "#FF3B3B"; // Danger
    if (risk > 0.5) return "#FFC857"; // Warning
    return "#00FF9C"; // Safe
  };

  useEffect(() => {
    // Clear old layers
    layersRef.current.forEach(layer => map.removeLayer(layer));
    layersRef.current = [];

    // Add new layers
    SENSOR_NODES.forEach((node, index) => {
      const point = data[index];
      const circle = L.circle(node.position as [number, number], {
        radius: point.radius,
        color: getColor(node.id, point.risk),
        fillColor: getColor(node.id, point.risk),
        fillOpacity: 0.2,
        weight: 1,
        dashArray: "5, 5",
      }).addTo(map);
      layersRef.current.push(circle);
    });

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      layersRef.current.forEach(layer => map.removeLayer(layer));
    };
  }, [data, map]);

  return null;
}
