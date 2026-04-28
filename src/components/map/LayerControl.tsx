"use client";

import { useRiskStore } from "@/store/useRiskStore";
import { Layers, Shield, Activity, Landmark } from "lucide-react";

export function LayerControl() {
  const { layers, toggleLayer } = useRiskStore();

  const config = [
    { id: 'infrastructure' as const, label: 'Infrastructure', icon: Landmark, color: 'text-yellow-400' },
    { id: 'vulnerability' as const, label: 'Vulnerability', icon: Activity, color: 'text-pink-500' },
    { id: 'historical' as const, label: 'Historical Data', icon: Shield, color: 'text-slate-400' },
  ];

  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <div className="glass-panel p-2 rounded-xl border border-white/10 shadow-2xl flex flex-col gap-1 min-w-[160px]">
        <div className="flex items-center gap-2 px-2 py-1 mb-1">
          <Layers className="w-4 h-4 text-white/40" />
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Map Layers</span>
        </div>
        
        {config.map((layer) => {
          const isActive = layers[layer.id];
          const Icon = layer.icon;
          
          return (
            <button
              key={layer.id}
              onClick={() => toggleLayer(layer.id)}
              className={`
                flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-300
                ${isActive ? 'bg-white/10 text-white shadow-inner' : 'text-white/40 hover:bg-white/5 hover:text-white/60'}
              `}
            >
              <div className="flex items-center gap-2">
                <Icon className={`w-3.5 h-3.5 ${isActive ? layer.color : 'text-current'}`} />
                <span className="text-xs font-medium">{layer.label}</span>
              </div>
              <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-safe shadow-[0_0_8px_rgba(0,255,156,0.6)]' : 'bg-white/10'}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
