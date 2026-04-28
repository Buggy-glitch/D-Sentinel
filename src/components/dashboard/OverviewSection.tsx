"use client";

import { useRiskStore } from "@/store/useRiskStore";
import { motion } from "framer-motion";
import { AlertTriangle, Info, TrendingUp, Users, MapPin, Wind, Droplets } from "lucide-react";

export function OverviewSection() {
  const { threatLevel, confidence, aiStatus } = useRiskStore();

  const insights = [
    {
      title: "Flood Risk Escalation",
      content: "AI models detect a 15% increase in water saturation levels across North Jakarta districts. Probability of flash flooding has crossed the critical threshold.",
      icon: AlertTriangle,
      color: "text-danger",
      bg: "bg-danger/10"
    },
    {
      title: "Evacuation Readiness",
      content: "All 3 primary sanctuaries are currently at 20% capacity. Logistics AI recommends pre-positioning medical supplies at Cipayung Haven.",
      icon: Info,
      color: "text-safe",
      bg: "bg-safe/10"
    },
    {
      title: "Climate Projection",
      content: "Upcoming 48-hour window indicates sustained heavy precipitation (85mm/day). Wind speeds expected to remain within operational limits for drone deployment.",
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/10"
    }
  ];

  return (
    <div className="w-full h-full p-8 pt-24 overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto space-y-12 pb-24">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              System Overview
            </div>
            <div className="w-2 h-2 rounded-full bg-safe animate-pulse" />
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">AI Status: {aiStatus}</span>
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">
            Jakarta Disaster <span className="text-primary text-glow">Intelligence</span>
          </h1>
          <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
            Real-time synchronization of hydraulic sensors, satellite imagery, and predictive AI models. 
            Monitoring 5 administrative cities with a current confidence rating of {confidence}%.
          </p>
        </motion.div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Active Sensors", value: "142", icon: Activity, sub: "98.2% Uptime" },
            { label: "Threat Index", value: `${threatLevel}%`, icon: AlertTriangle, sub: "Increasing Trend" },
            { label: "Protected Areas", value: "5 Districts", icon: Shield, sub: "DKI Jakarta Province" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4"
            >
              <div className="flex justify-between items-start">
                <div className="p-2 rounded-lg bg-white/5">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-[10px] font-bold text-safe uppercase tracking-widest">{stat.sub}</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Insights & Alerts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
          <div className="space-y-8">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              Strategic Insights
            </h2>
            <div className="space-y-4">
              {insights.map((insight, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className={`p-6 rounded-2xl border border-white/5 ${insight.bg} space-y-3`}
                >
                  <div className="flex items-center gap-3">
                    <insight.icon className={`w-5 h-5 ${insight.color}`} />
                    <h3 className="font-bold text-white text-sm uppercase tracking-wider">{insight.title}</h3>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {insight.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Droplets className="w-5 h-5 text-primary" />
              Environmental Metrics
            </h2>
            <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-8">
               <div className="space-y-6">
                  {[
                    { label: "Avg Precipitation", value: "42mm", progress: 65 },
                    { label: "River Flow Velocity", value: "2.4m/s", progress: 40 },
                    { label: "Ground Saturation", value: "78%", progress: 85 }
                  ].map((m, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40 uppercase font-bold tracking-widest">{m.label}</span>
                        <span className="text-white font-mono font-bold">{m.value}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${m.progress}%` }}
                          className={`h-full ${m.progress > 80 ? 'bg-danger' : m.progress > 50 ? 'bg-warning' : 'bg-safe'}`}
                        />
                      </div>
                    </div>
                  ))}
               </div>
               
               <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/20">
                    <Wind className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Wind Vector Stability</div>
                    <div className="text-xs text-white/40">Direction: SSE • 12 knots</div>
                  </div>
                  <div className="ml-auto text-safe text-xs font-bold uppercase">Stable</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Minimal icons to avoid missing imports
function Activity(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

function Shield(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
