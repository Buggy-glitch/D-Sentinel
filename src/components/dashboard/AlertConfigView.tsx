"use client";

import { useRiskStore } from "@/store/useRiskStore";
import { motion } from "framer-motion";
import { 
  Bell, 
  MessageSquare, 
  Mail, 
  Smartphone, 
  ShieldAlert, 
  Cpu, 
  Zap,
  Globe,
  Settings2
} from "lucide-react";

export function AlertConfigView() {
  const { alertConfig, setAlertConfig } = useRiskStore();

  const toggleChannel = (channel: keyof typeof alertConfig.channels) => {
    setAlertConfig({
      channels: {
        ...alertConfig.channels,
        [channel]: !alertConfig.channels[channel]
      }
    });
  };

  return (
    <div className="w-full h-full p-8 pt-24 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto space-y-12 pb-24">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
            <Settings2 className="w-4 h-4" />
            Control Center
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">Alert Configuration</h1>
          <p className="text-white/40 text-sm max-w-xl">
            Configure how D-SENTINEL communicates with field responders and the public. Adjust AI autonomy levels and threshold sensitivity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Notification Channels */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6"
          >
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              Communication Channels
            </h2>
            
            <div className="space-y-3">
              {[
                { id: 'sms' as const, label: 'SMS Gateway', icon: MessageSquare, desc: 'High priority text alerts' },
                { id: 'whatsapp' as const, label: 'WhatsApp Business', icon: Globe, desc: 'Detailed media & map links' },
                { id: 'email' as const, label: 'Email Reports', icon: Mail, desc: 'Post-event data analysis' },
                { id: 'push' as const, label: 'Mobile Push', icon: Smartphone, desc: 'Responder app notifications' },
              ].map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => toggleChannel(channel.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    alertConfig.channels[channel.id] 
                      ? 'bg-primary/10 border-primary/20 text-white' 
                      : 'bg-white/5 border-white/5 text-white/40 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${alertConfig.channels[channel.id] ? 'bg-primary/20' : 'bg-white/5'}`}>
                      <channel.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-sm">{channel.label}</div>
                      <div className="text-[10px] opacity-60">{channel.desc}</div>
                    </div>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${alertConfig.channels[channel.id] ? 'bg-primary' : 'bg-white/10'}`}>
                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${alertConfig.channels[channel.id] ? 'right-1' : 'left-1'}`} />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* AI Autonomy & Logic */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary" />
                AI Autonomy Level
              </h2>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
                    <span>Automation Threshold</span>
                    <span className="text-primary">{alertConfig.aiAutonomy}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={alertConfig.aiAutonomy}
                    onChange={(e) => setAlertConfig({ aiAutonomy: parseInt(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <p className="text-[10px] text-white/30 italic">
                    Determines at what confidence level the AI can execute autonomous broadcasts without human verification.
                  </p>
                </div>

                <div className="h-[1px] bg-white/5" />

                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <div className="text-sm font-bold text-white">Auto-Evacuation Routes</div>
                        <div className="text-xs text-white/40 text-pretty max-w-[200px]">Push routes immediately when threat crosses 80%.</div>
                      </div>
                      <button 
                        onClick={() => setAlertConfig({ autoEvac: !alertConfig.autoEvac })}
                        className={`w-12 h-6 rounded-full relative transition-colors ${alertConfig.autoEvac ? 'bg-safe' : 'bg-white/10'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${alertConfig.autoEvac ? 'right-1' : 'left-1'}`} />
                      </button>
                   </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-danger/20 bg-danger/5 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-danger/20">
                <ShieldAlert className="w-6 h-6 text-danger" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold text-white">Override System Locks</div>
                <div className="text-[10px] text-white/60 leading-relaxed uppercase font-medium">
                  Manual safety override for critical infrastructure shutdown. Use only in catastrophic flood scenarios.
                </div>
                <button className="text-[10px] font-bold text-danger hover:underline mt-2">
                  ACTIVATE EMERGENCY LOCKDOWN
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Global Thresholds */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-8 rounded-3xl border border-white/5"
        >
          <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-8">
            <Zap className="w-5 h-5 text-warning" />
            Global Trigger Thresholds
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: 'River Level', unit: 'meters', warning: 1.5, danger: 2.2, color: 'text-primary' },
              { label: 'Rain Intensity', unit: 'mm/h', warning: 20, danger: 50, color: 'text-warning' },
              { label: 'Ground Saturation', unit: '%', warning: 75, danger: 90, color: 'text-danger' },
            ].map((t, i) => (
              <div key={i} className="space-y-6">
                <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{t.label} ({t.unit})</div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-white/60 uppercase">
                      <span>Warning</span>
                      <span className="font-mono">{t.warning}</span>
                    </div>
                    <div className="h-1 bg-warning/30 rounded-full">
                       <div className="h-full bg-warning rounded-full" style={{ width: '40%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-white/60 uppercase">
                      <span>Danger</span>
                      <span className="font-mono">{t.danger}</span>
                    </div>
                    <div className="h-1 bg-danger/30 rounded-full">
                       <div className="h-full bg-danger rounded-full" style={{ width: '70%' }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
