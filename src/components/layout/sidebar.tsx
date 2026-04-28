"use client";

import React from "react";
import { 
  LayoutGrid, 
  Map as MapIcon, 
  Shield, 
  Settings, 
  Activity, 
  Zap,
  Menu
} from "lucide-react";
import { useRiskStore, RiskState } from "@/store/useRiskStore";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems: { icon: any, label: string, view: RiskState['activeView'] }[] = [
  { icon: LayoutGrid, label: "Overview", view: "overview" },
  { icon: MapIcon, label: "Risk Map", view: "risk-map" },
  { icon: Shield, label: "Alert Config", view: "alerts" },
  { icon: Activity, label: "Live Feed", view: "live" },
  { icon: Settings, label: "System settings", view: "settings" },
];

export function Sidebar() {
  const [isHovered, setIsHovered] = React.useState(false);
  const { activeView, setActiveView } = useRiskStore();

  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "h-screen bg-background border-r border-white/5 relative z-[1100] transition-all duration-300 ease-in-out flex flex-col overflow-hidden",
        isHovered ? "w-80" : "w-20"
      )}
    >
      {/* Sidebar Header */}
      <div className={cn(
        "flex items-center transition-all duration-300",
        isHovered ? "p-8 justify-between" : "py-8 pl-8 justify-start"
      )}>
        <div className="flex items-center gap-3 overflow-hidden min-w-max">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(0,209,255,0.3)] shrink-0">
            <Zap className="w-5 h-5 text-background fill-background" />
          </div>
          <span className={cn(
            "font-bold tracking-tight text-xl text-white transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
          )}>
            D-SENTINEL
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className={cn(
        "flex-1 py-8 space-y-1 transition-all duration-300",
        isHovered ? "px-4" : "px-0"
      )}>
        {navItems.map((item, index) => {
          const isActive = activeView === item.view;
          return (
            <button
              key={index}
              onClick={() => setActiveView(item.view)}
              className={cn(
                "w-full flex items-center rounded-xl transition-all group relative overflow-hidden",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-white/40 hover:bg-white/5 hover:text-white",
                isHovered ? "gap-4 p-4" : "justify-start p-4 pl-8"
              )}
            >
              <item.icon className={cn(
                "w-6 h-6 transition-all group-hover:scale-110 shrink-0",
                isActive && "text-primary"
              )} />
              
              <span className={cn(
                "font-medium text-sm tracking-tight whitespace-nowrap transition-all duration-300",
                isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
              )}>
                {item.label}
              </span>

              {isHovered && isActive && (
                <motion.div 
                  layoutId="active-dot"
                  className="ml-auto w-1 h-1 rounded-full bg-primary shadow-[0_0_8px_#00D1FF]" 
                />
              )}
              
              {/* Active Indicator Bar */}
              {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-primary rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Status */}
      <div className={cn(
        "transition-all duration-300",
        isHovered ? "p-6" : "py-8 pl-8"
      )}>
        <div className={cn(
          "transition-all duration-300",
          isHovered ? "bg-white/[0.02] border border-white/5 rounded-xl p-4" : "flex items-center justify-start"
        )}>
          <div className={cn(
            "flex items-center gap-2 transition-all duration-300",
            isHovered ? "mb-2" : "mb-0"
          )}>
            <div className="w-2 h-2 rounded-full bg-safe animate-pulse shrink-0" />
            <span className={cn(
              "text-[10px] font-bold uppercase tracking-widest text-safe transition-all duration-300",
              isHovered ? "opacity-100" : "opacity-0 w-0 pointer-events-none"
            )}>
              AI_SYNC_ACTIVE
            </span>
          </div>
          <p className={cn(
            "text-[10px] text-white/30 font-mono leading-tight uppercase transition-all duration-300",
            isHovered ? "opacity-100 h-auto" : "opacity-0 h-0 pointer-events-none"
          )}>
            Operational latency: 14ms
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
