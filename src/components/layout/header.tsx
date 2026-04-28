"use client";

import React from "react";
import { 
  Bell, 
  Search, 
  Wifi, 
  Cpu, 
  User,
  ShieldCheck
} from "lucide-react";
import { motion } from "framer-motion";
import { formatTimestamp } from "@/lib/utils";

export function Header() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-20 border-b border-secondary/50 flex items-center px-8 bg-background/50 backdrop-blur-md z-10"
    >
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Regional Commander Dashboard
          </h1>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span>Operational Center: Sector 7G</span>
          </div>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-6">
        {/* System Stats */}
        <div className="hidden lg:flex items-center gap-4 px-4 py-2 rounded-lg bg-secondary/30 border border-secondary/50">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-primary" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Neural Load</span>
              <span className="text-xs font-mono">24.2%</span>
            </div>
          </div>
          <div className="w-px h-8 bg-secondary/50" />
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-emerald-500" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Uplink</span>
              <span className="text-xs font-mono">1.2 Gbps</span>
            </div>
          </div>
        </div>

        {/* Clock */}
        <div className="flex flex-col items-end min-w-[100px]">
          <span className="text-sm font-mono font-bold text-primary">
            {formatTimestamp(time)}
          </span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
            Local Operational Time
          </span>
        </div>

        {/* Notifications & User */}
        <div className="flex items-center gap-3 ml-4">
          <button className="relative p-2 rounded-full hover:bg-secondary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-background" />
          </button>
          <div className="w-px h-6 bg-secondary/50 mx-1" />
          <button className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full border border-secondary/50 hover:bg-secondary transition-colors group">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
