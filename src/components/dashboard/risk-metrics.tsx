"use client";

import React from "react";
import { 
  Waves, 
  Wind, 
  Thermometer, 
  Activity, 
  AlertTriangle,
  TrendingDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MetricProps {
  label: string;
  value: string;
  unit?: string;
  status: "safe" | "warning" | "danger";
  icon: React.ElementType;
  trend?: string;
}

function MetricCard({ label, value, unit, status, icon: Icon, trend }: MetricProps) {
  const statusColors = {
    safe: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    warning: "text-warning bg-warning/10 border-warning/20",
    danger: "text-danger bg-danger/10 border-danger/20",
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.02, translateY: -5 }}
      className="glass-panel p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-16 h-16" />
      </div>

      <div className="flex items-center justify-between">
        <div className={cn("p-2.5 rounded-xl border", statusColors[status])}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground bg-secondary/30 px-2 py-1 rounded-full uppercase tracking-wider">
            <TrendingDown className="w-3 h-3 text-emerald-500" />
            {trend}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
          {label}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tighter tabular-nums">
            {value}
          </span>
          {unit && (
            <span className="text-sm font-medium text-muted-foreground">
              {unit}
            </span>
          )}
        </div>
      </div>

      <div className="mt-2 w-full h-1 bg-secondary/30 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "65%" }}
          className={cn(
            "h-full rounded-full",
            status === "safe" && "bg-emerald-500",
            status === "warning" && "bg-warning",
            status === "danger" && "bg-danger"
          )}
        />
      </div>
    </motion.div>
  );
}

export function RiskMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-8 pt-0">
      <MetricCard 
        label="Water Level" 
        value="4.2" 
        unit="m" 
        status="warning" 
        icon={Waves} 
        trend="-0.2/h"
      />
      <MetricCard 
        label="Wind Speed" 
        value="12.5" 
        unit="km/h" 
        status="safe" 
        icon={Wind} 
        trend="Steady"
      />
      <MetricCard 
        label="Ground Vibration" 
        value="0.02" 
        unit="g" 
        status="safe" 
        icon={Activity} 
      />
      <MetricCard 
        label="Temperature" 
        value="31.4" 
        unit="°C" 
        status="safe" 
        icon={Thermometer} 
      />
    </div>
  );
}
