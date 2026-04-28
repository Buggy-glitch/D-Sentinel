"use client";

import React from "react";
import { Terminal, Cpu, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: "info" | "success" | "warning" | "error";
  agent: string;
}

const INITIAL_LOGS: LogEntry[] = [
  { id: "1", timestamp: new Date(), message: "Neural pathways initialized.", type: "info", agent: "Core" },
  { id: "2", timestamp: new Date(), message: "Scanning regional sensor network...", type: "info", agent: "Sentry" },
  { id: "3", timestamp: new Date(), message: "Connection established with 142 endpoints.", type: "success", agent: "Comm" },
];

export function AIActionLog() {
  const [logs, setLogs] = React.useState<LogEntry[]>(INITIAL_LOGS);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Simulation of incoming logs
  React.useEffect(() => {
    const scripts = [
      { msg: "Analyzing rainfall patterns in Sector C...", type: "info", agent: "Predict" },
      { msg: "High water level detected at Station 04.", type: "warning", agent: "Sentry" },
      { msg: "Calculating potential flood vectors...", type: "info", agent: "Core" },
      { msg: "Informing local authorities about Sector C risk.", type: "success", agent: "Agent-01" },
      { msg: "Optimizing evacuation routes based on traffic...", type: "info", agent: "Route-AI" },
    ];

    let index = 0;
    const interval = setInterval(() => {
      const script = scripts[index % scripts.length];
      const newLog: LogEntry = {
        id: Math.random().toString(),
        timestamp: new Date(),
        message: script.msg,
        type: script.type as any,
        agent: script.agent
      };
      setLogs(prev => [...prev.slice(-19), newLog]);
      index++;
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="glass-panel rounded-2xl flex flex-col h-full overflow-hidden border-blue-500/20">
      <div className="p-4 border-b border-secondary/50 flex items-center justify-between bg-primary/5">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
            Autonomous Action Log
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-500">SYSTEM_LIVE</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 p-4 font-mono text-[11px] space-y-3 overflow-y-auto scrollbar-hide"
      >
        <AnimatePresence mode="popLayout">
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex gap-3 group"
            >
              <span className="text-muted-foreground shrink-0 opacity-50">
                [{log.timestamp.toLocaleTimeString([], { hour12: false })}]
              </span>
              <span className="text-primary font-bold shrink-0 min-w-[50px]">
                {log.agent}:
              </span>
              <span className={cn(
                "flex-1",
                log.type === "success" && "text-emerald-400",
                log.type === "warning" && "text-warning",
                log.type === "error" && "text-danger",
                log.type === "info" && "text-foreground"
              )}>
                {log.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-3 bg-secondary/20 flex items-center gap-3">
        <Loader2 className="w-3 h-3 animate-spin text-primary" />
        <span className="text-[10px] text-muted-foreground italic font-mono">
          AI Agent is thinking...
        </span>
      </div>
    </div>
  );
}
