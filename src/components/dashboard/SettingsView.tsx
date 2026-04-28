"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Settings, 
  Cpu, 
  Globe, 
  Database, 
  ShieldCheck, 
  Volume2, 
  HardDrive,
  Wifi,
  Battery,
  Save,
  RotateCcw
} from "lucide-react";

type SettingTab = 'system' | 'hardware' | 'api' | 'security';

export function SettingsView() {
  const [activeTab, setActiveTab] = useState<SettingTab>('system');

  const tabs: { id: SettingTab, label: string, icon: any }[] = [
    { id: 'system', label: 'System', icon: Settings },
    { id: 'hardware', label: 'Hardware', icon: Cpu },
    { id: 'api', label: 'Integrations', icon: Globe },
    { id: 'security', label: 'Security', icon: ShieldCheck },
  ];

  return (
    <div className="w-full h-full p-8 pt-24 overflow-hidden flex flex-col">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col gap-8 min-h-0">
        {/* Header */}
        <div className="flex justify-between items-end shrink-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
               <Settings className="w-4 h-4 text-primary" />
               <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Platform Preferences</span>
            </div>
            <h1 className="text-4xl font-bold text-white tracking-tight">System Settings</h1>
          </div>
          <div className="flex gap-3">
             <button className="px-4 py-2 rounded-xl bg-white/5 text-white/60 text-xs font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
                <RotateCcw className="w-4 h-4" />
                Reset
             </button>
             <button className="px-6 py-2 rounded-xl bg-primary text-background text-xs font-bold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,209,255,0.4)] transition-all">
                <Save className="w-4 h-4" />
                Save Changes
             </button>
          </div>
        </div>

        <div className="flex-1 flex gap-8 min-h-0">
          {/* Navigation Sidebar */}
          <div className="w-64 flex flex-col gap-2 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id 
                    ? 'bg-primary/10 text-primary border border-primary/20 shadow-inner' 
                    : 'text-white/40 hover:bg-white/5 hover:text-white/60'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div layoutId="tab-indicator" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 glass-panel rounded-3xl border border-white/5 p-8 overflow-y-auto custom-scrollbar">
            <AnimatePresence mode="wait">
              {activeTab === 'system' && (
                <motion.div
                  key="system"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <SectionTitle title="General Preferences" subtitle="Configure core platform behavior and appearance." />
                  <div className="grid grid-cols-2 gap-6">
                    <ToggleCard title="Dark Mode" desc="Enable deep-space theme" active={true} />
                    <ToggleCard title="Auto-Sync" desc="Real-time telemetry updates" active={true} />
                  </div>
                  <div className="space-y-4">
                    <SelectField label="System Language" options={['English (US)', 'Bahasa Indonesia', 'Standard Malay']} />
                    <SelectField label="Timezone" options={['(GMT+07:00) Jakarta', '(GMT+08:00) Singapore', '(GMT+00:00) UTC']} />
                  </div>
                  <div className="h-[1px] bg-white/5" />
                  <SectionTitle title="Audio Notifications" subtitle="Sound patterns for emergency alerts." />
                  <div className="space-y-4">
                    <VolumeSlider label="Master Alert Volume" value={85} />
                    <ToggleCard title="Critical Siren" desc="High-intensity audio for Danger levels" active={true} icon={Volume2} />
                  </div>
                </motion.div>
              )}

              {activeTab === 'hardware' && (
                <motion.div
                  key="hardware"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <SectionTitle title="Sensor Diagnostics" subtitle="Monitoring the health of physical deployments." />
                  <div className="space-y-4">
                    {[
                      { name: 'RS-JAK-NORTH-01', type: 'Radar Sensor', signal: 92, bat: 84, status: 'Healthy' },
                      { name: 'US-JAK-WEST-04', type: 'Ultrasonic', signal: 45, bat: 12, status: 'Low Battery' },
                      { name: 'PL-JAK-CENT-02', type: 'Pressure Logger', signal: 98, bat: 95, status: 'Healthy' },
                    ].map((s, i) => (
                      <div key={i} className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 transition-hover hover:border-white/10 group">
                        <div className={`p-3 rounded-xl ${s.status === 'Healthy' ? 'bg-safe/20 text-safe' : 'bg-danger/20 text-danger'}`}>
                          <Database className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-white group-hover:text-primary transition-colors">{s.name}</div>
                          <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest">{s.type}</div>
                        </div>
                        <div className="flex items-center gap-4">
                           <div className="text-right">
                              <div className="flex items-center gap-1 text-[10px] text-white/40 mb-1">
                                <Wifi className="w-3 h-3" /> SIGNAL
                              </div>
                              <div className="text-xs font-mono text-white">{s.signal}%</div>
                           </div>
                           <div className="text-right">
                              <div className="flex items-center gap-1 text-[10px] text-white/40 mb-1">
                                <Battery className="w-3 h-3" /> POWER
                              </div>
                              <div className="text-xs font-mono text-white">{s.bat}%</div>
                           </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${s.status === 'Healthy' ? 'bg-safe/10 text-safe' : 'bg-danger/10 text-danger'}`}>
                          {s.status}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-4 rounded-2xl border border-white/10 border-dashed text-white/40 text-xs font-bold hover:bg-white/5 hover:text-white transition-all uppercase tracking-[0.2em]">
                    Run Global Calibration Check
                  </button>
                </motion.div>
              )}

              {activeTab === 'api' && (
                <motion.div
                  key="api"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <SectionTitle title="Third-Party Integrations" subtitle="Manage keys and connectivity for external services." />
                  <div className="space-y-4">
                    <ApiKeyField label="OpenWeather Platform" value="sk_live_4920_jakarta_met" status="Connected" />
                    <ApiKeyField label="NASA EONET API" value="api_key_xxxxxxxxxxxxxxxx" status="Disconnected" />
                    <ApiKeyField label="Twitter X (Citizen Scraping)" value="auth_token_9821_sentinel" status="Connected" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="space-y-1">
      <h2 className="text-lg font-bold text-white tracking-tight">{title}</h2>
      <p className="text-sm text-white/40">{subtitle}</p>
    </div>
  );
}

function ToggleCard({ title, desc, active, icon: Icon }: { title: string, desc: string, active: boolean, icon?: any }) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {Icon && <Icon className="w-4 h-4 text-primary" />}
        <div>
          <div className="text-sm font-bold text-white">{title}</div>
          <div className="text-[10px] text-white/40">{desc}</div>
        </div>
      </div>
      <div className={`w-10 h-5 rounded-full relative transition-colors ${active ? 'bg-primary' : 'bg-white/10'}`}>
        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${active ? 'right-1' : 'left-1'}`} />
      </div>
    </div>
  );
}

function SelectField({ label, options }: { label: string, options: string[] }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-white/40 uppercase tracking-widest">{label}</label>
      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary transition-colors appearance-none">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

function VolumeSlider({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
        <span>{label}</span>
        <span className="text-primary">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ApiKeyField({ label, value, status }: { label: string, value: string, status: 'Connected' | 'Disconnected' }) {
  return (
    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-3">
      <div className="flex justify-between items-center">
        <div className="text-sm font-bold text-white">{label}</div>
        <div className={`text-[10px] font-bold uppercase tracking-widest ${status === 'Connected' ? 'text-safe' : 'text-danger'}`}>{status}</div>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 bg-black/20 rounded-lg px-3 py-2 text-xs font-mono text-white/40 truncate">
          {value}
        </div>
        <button className="px-3 py-2 rounded-lg bg-white/5 text-[10px] font-bold text-white hover:bg-white/10 transition-all uppercase">
          Refresh
        </button>
      </div>
    </div>
  );
}
