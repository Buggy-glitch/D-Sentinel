"use client";

import { useRiskStore } from "@/store/useRiskStore";
import { Activity, ShieldCheck, Wifi, Eye, EyeOff } from "lucide-react";

export function Topbar() {
  const { aiStatus, lastUpdate, showCards, toggleCards } = useRiskStore();

  return (
    <div className="fixed top-6 left-6 right-6 z-[1000] flex justify-between items-center px-6 py-3 glass-panel rounded-xl">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-background" />
            </div>
            <div className="flex flex-col">
                <span className="text-white font-bold tracking-tight text-sm uppercase">D-SENTINEL</span>
                <span className="text-white/40 text-[10px] font-mono leading-none">AI DISASTER MITIGATION</span>
            </div>
        </div>
        
        <div className="h-6 w-[1px] bg-white/10" />
        
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <Wifi className={`w-3 h-3 ${aiStatus === 'active' ? 'text-safe' : 'text-danger'} animate-pulse`} />
                <span className="text-[10px] font-mono text-white/60">NODE_UP_JA-04</span>
            </div>
            <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-primary animate-pulse" />
                <span className="text-[10px] font-mono text-white/60">LIVE_LATENCY: 14ms</span>
            </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={toggleCards}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group"
          title={showCards ? "Hide all cards" : "Show all cards"}
        >
          {showCards ? <EyeOff className="w-3.5 h-3.5 text-white/60 group-hover:text-white" /> : <Eye className="w-3.5 h-3.5 text-primary" />}
          <span className="text-[10px] font-mono text-white/60 group-hover:text-white">
            {showCards ? "HIDE_CARDS" : "SHOW_CARDS"}
          </span>
        </button>

        <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-white/40 uppercase">AI Status</span>
            <span className={`text-[10px] font-mono ${aiStatus === 'active' ? 'text-safe' : 'text-danger'}`}>
                {aiStatus.toUpperCase()}_OPTIMIZED
            </span>
        </div>
        <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-white/40 uppercase">Sync Time</span>
            <span className="text-[10px] font-mono text-white">{lastUpdate}</span>
        </div>
      </div>
    </div>
  );
}
