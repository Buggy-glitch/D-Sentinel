"use client";

import React from "react";
import { 
  Maximize2, 
  MapPin, 
  Layers, 
  Navigation2,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function MapSection() {
  return (
    <div className="glass-panel rounded-2xl h-full relative overflow-hidden flex flex-col group">
      {/* Map Header Overlay */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex gap-2 pointer-events-auto">
          <div className="bg-background/80 backdrop-blur-md border border-secondary/50 p-2 rounded-lg flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-2">Layer:</span>
            <div className="flex bg-secondary/50 rounded-md p-1 items-center gap-1">
              <button className="px-3 py-1 text-[10px] font-bold rounded bg-primary text-white shadow-lg shadow-primary/20">RISK_VECTOR</button>
              <button className="px-3 py-1 text-[10px] font-bold rounded hover:bg-secondary transition-colors">SENSORS</button>
              <button className="px-3 py-1 text-[10px] font-bold rounded hover:bg-secondary transition-colors">EVAC_ROUTE</button>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pointer-events-auto">
          <button className="bg-background/80 backdrop-blur-md border border-secondary/50 p-2 rounded-lg hover:bg-secondary transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stylized Map Placeholder */}
      <div className="flex-1 bg-slate-950 relative overflow-hidden group-hover:cursor-grab active:cursor-grabbing">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
            backgroundSize: "40px 40px" 
          }} 
        />
        
        {/* Scan Line Animation */}
        <div className="scanline" />

        {/* Mock Map Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 800 600" className="w-full h-full opacity-40">
            <path 
              d="M100 100 Q 200 50 300 100 T 500 100 T 700 150" 
              fill="none" 
              stroke="white" 
              strokeWidth="1" 
              strokeDasharray="5,5" 
            />
            <path 
              d="M150 400 Q 300 350 450 400 T 750 350" 
              fill="none" 
              stroke="white" 
              strokeWidth="1" 
              strokeDasharray="5,5" 
            />
          </svg>
        </div>

        {/* Hotspots */}
        <Hotspot top="30%" left="40%" status="warning" label="SECTOR_C: RAIN_INTENSITY_HIGH" />
        <Hotspot top="60%" left="70%" status="danger" label="SECTOR_G: WATER_LEVEL_CRITICAL" />
        <Hotspot top="45%" left="25%" status="safe" label="SECTOR_A: OPS_NORMAL" />

        {/* Compass / HUD info */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-1 pointer-events-none">
          <div className="flex items-center gap-2 text-[10px] font-mono text-primary font-bold">
            <Navigation2 className="w-3 h-3 rotate-45" />
            06°12'11"S 106°49'47"E
          </div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-widest">
            Tracking Active Satellite: SAT-DS2
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 bg-secondary/10 border-t border-secondary/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Safe Zones</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-warning" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">At Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-danger" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Emergency</span>
          </div>
        </div>
        <span className="text-[10px] text-muted-foreground font-mono italic">
          Map data simulated for demo purposes
        </span>
      </div>
    </div>
  );
}

function Hotspot({ top, left, status, label }: { top: string; left: string; status: "safe" | "warning" | "danger"; label: string }) {
  return (
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      style={{ top, left }}
      className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20"
    >
      <div className={cn(
        "relative flex items-center justify-center",
        status === "safe" && "text-emerald-500",
        status === "warning" && "text-warning",
        status === "danger" && "text-danger"
      )}>
        <motion.div 
          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute w-8 h-8 rounded-full bg-current"
        />
        <div className="w-3 h-3 rounded-full bg-current shadow-[0_0_10px_currentColor]" />
        
        {/* Tooltip */}
        <div className="absolute top-1/2 left-4 -translate-y-1/2 ml-2 px-3 py-1.5 rounded bg-background/90 backdrop-blur-md border border-secondary text-[10px] whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity pointer-events-none flex flex-col gap-0.5">
          <span className="font-bold flex items-center gap-1 uppercase tracking-tight">
            {status !== 'safe' && <AlertTriangle className="w-3 h-3" />}
            {status}
          </span>
          <span className="text-muted-foreground font-mono">{label}</span>
        </div>
      </div>
    </motion.div>
  );
}
