"use client";

import { useRiskStore, SENSOR_NODES } from "@/store/useRiskStore";
import { TrendingUp, TrendingDown, Eye, AlertTriangle } from "lucide-react";
import * as Progress from "@radix-ui/react-progress";

export function RiskSidebar() {
  const { threatLevel, confidence, timeRange } = useRiskStore();

  // Helper to calculate node status and values based on time range
  const getDynamicNodes = () => {
    const multi = { now: 1, "24h": 1.4, "48h": 1.8, "72h": 2.2 }[timeRange];
    
    return SENSOR_NODES.map(node => {
        const val = Number((node.baseWaterLevel * multi).toFixed(1));
        let status: "STABLE" | "WARNING" | "CRITICAL" = "STABLE";
        
        if (multi > node.statusThresholds.alert) status = "CRITICAL";
        else if (multi > node.statusThresholds.warning) status = "WARNING";

        return {
            name: node.id,
            status,
            val: val + "m"
        };
    });
  };

  const dynamicNodes = getDynamicNodes();

  return (
    <div className="w-72 flex flex-col gap-6">
      {/* Main Threat Panel */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col gap-6">
        <div className="flex justify-between items-start">
            <div className="flex flex-col">
                <span className="text-white/40 text-[10px] font-mono uppercase tracking-widest">Regional Threat</span>
                <span className="text-3xl font-mono font-bold text-danger">{threatLevel.toFixed(1)}%</span>
            </div>
            <div className="p-2 bg-danger/10 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-danger" />
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/40 uppercase">Confidence Score</span>
                <span className="text-safe">{confidence.toFixed(1)}%</span>
            </div>
            <Progress.Root
                className="relative overflow-hidden bg-white/5 rounded-full h-1.5 w-full"
                value={confidence}
            >
                <Progress.Indicator
                    className="bg-safe w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.65, 0, 0.35, 1)]"
                    style={{ transform: `translateX(-${100 - confidence}%)` }}
                />
            </Progress.Root>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-[10px] font-mono text-white/40 block mb-1">PRECIPITATION</span>
                <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-danger" />
                    <span className="text-sm font-mono text-white font-medium">+{Math.round(12 * (timeRange === 'now' ? 1 : 1.5))}%</span>
                </div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-[10px] font-mono text-white/40 block mb-1">DRAINAGE</span>
                <div className="flex items-center gap-1">
                    <TrendingDown className="w-3 h-3 text-warning" />
                    <span className="text-sm font-mono text-white font-medium">-{Math.round(4 * (timeRange === 'now' ? 1 : 2))}%</span>
                </div>
            </div>
        </div>
      </div>

      {/* Observational Nodes */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 max-h-[300px] overflow-y-auto custom-scrollbar">
         <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-white uppercase tracking-tight">Active Nodes</span>
         </div>
         
         {dynamicNodes.map((node) => (
            <div key={node.name} className="flex justify-between items-center group cursor-pointer hover:bg-white/5 p-2 -m-2 rounded-lg transition-colors">
                <div className="flex flex-col">
                    <span className="text-[10px] text-white/80 font-mono">{node.name}</span>
                    <span className={`text-[9px] font-mono ${
                      node.status === 'CRITICAL' ? 'text-danger' : node.status === 'WARNING' ? 'text-warning' : 'text-safe'
                    }`}>
                        {node.status}
                    </span>
                </div>
                <span className="text-xs font-mono text-white/60">{node.val}</span>
            </div>
         ))}
      </div>
    </div>
  );
}
