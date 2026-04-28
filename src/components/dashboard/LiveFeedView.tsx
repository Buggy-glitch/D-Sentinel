"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  User, 
  Cpu, 
  MapPin, 
  ShieldAlert, 
  Clock, 
  Radio,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

interface FeedItem {
  id: string;
  source: 'sensor' | 'citizen' | 'ai' | 'field';
  type: 'info' | 'warning' | 'danger';
  message: string;
  location: string;
  timestamp: string;
}

const MOCK_MESSAGES = [
  { source: 'sensor', type: 'warning', message: "Pluit Reservoir water level approaching Alert Level 2.", location: "North Jakarta" },
  { source: 'ai', type: 'info', message: "Predictive model suggests 15% increase in runoff for East Jakarta.", location: "East Jakarta" },
  { source: 'field', type: 'info', message: "Team Alpha deployed to Muara Karang for barrier inspection.", location: "North Jakarta" },
  { source: 'citizen', type: 'warning', message: "Flash flooding reported at Jl. Sudirman intersection. Depth ~20cm.", location: "Central Jakarta" },
  { source: 'sensor', type: 'info', message: "Ciliwung River flow rate stabilized at 2.4m/s.", location: "South Jakarta" },
  { source: 'ai', type: 'danger', message: "CRITICAL: Convergence of rain cells detected over West Jakarta.", location: "West Jakarta" },
  { source: 'field', type: 'info', message: "Evacuation center GBK Sanctuary reporting 45% capacity.", location: "Central Jakarta" },
  { source: 'citizen', type: 'info', message: "Alternate route via Kebun Jeruk remains clear.", location: "West Jakarta" },
];

export function LiveFeedView() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'sensor' | 'ai' | 'field' | 'citizen'>('all');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial items
    const initialItems = MOCK_MESSAGES.slice(0, 5).map((m, i) => ({
      ...m,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(Date.now() - i * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    } as FeedItem));
    setItems(initialItems);

    // Generation interval
    const interval = setInterval(() => {
      const template = MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)];
      const newItem: FeedItem = {
        ...template,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      };
      setItems(prev => [newItem, ...prev.slice(0, 49)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const filteredItems = items.filter(item => 
    activeFilter === 'all' || item.source === activeFilter
  );

  const getSourceIcon = (source: FeedItem['source']) => {
    switch (source) {
      case 'sensor': return <Activity className="w-3 h-3" />;
      case 'ai': return <Cpu className="w-3 h-3" />;
      case 'citizen': return <User className="w-3 h-3" />;
      case 'field': return <Radio className="w-3 h-3" />;
    }
  };

  const getSeverityStyle = (type: FeedItem['type']) => {
    switch (type) {
      case 'danger': return 'border-danger/30 bg-danger/5 text-danger';
      case 'warning': return 'border-warning/30 bg-warning/5 text-warning';
      case 'info': return 'border-primary/30 bg-primary/5 text-primary';
    }
  };

  const filters: { id: typeof activeFilter, label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'sensor', label: 'Sensors' },
    { id: 'ai', label: 'AI' },
    { id: 'field', label: 'Field' },
    { id: 'citizen', label: 'Citizens' },
  ];

  return (
    <div className="w-full h-full p-8 pt-24 overflow-hidden flex flex-col">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col gap-8 min-h-0">
        {/* Header */}
        <div className="flex justify-between items-end shrink-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-safe animate-pulse" />
               <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Live Situational Feed</span>
            </div>
            <h1 className="text-4xl font-bold text-white tracking-tight">Intelligence Stream</h1>
          </div>
          <div className="flex gap-4">
             <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-3">
                <div className="text-right">
                  <div className="text-[10px] text-white/40 font-bold uppercase">System Latency</div>
                  <div className="text-xs text-safe font-mono">14ms</div>
                </div>
                <div className="w-[1px] h-6 bg-white/10" />
                <div className="text-right">
                  <div className="text-[10px] text-white/40 font-bold uppercase">Active Filter</div>
                  <div className="text-xs text-primary font-mono uppercase">{activeFilter}</div>
                </div>
             </div>
          </div>
        </div>

        {/* Feed Container */}
        <div className="flex-1 glass-panel rounded-3xl border border-white/5 overflow-hidden flex flex-col min-h-0">
           <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex gap-2">
                 {filters.map(f => (
                   <button 
                    key={f.id} 
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${activeFilter === f.id ? 'bg-primary text-background' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
                   >
                     {f.label}
                   </button>
                 ))}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-white/20 font-bold uppercase">
                <Clock className="w-3 h-3" />
                Auto-Updating Every 4s
              </div>
           </div>

           <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              <AnimatePresence initial={false}>
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -20, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, x: 50 }}
                    className={`group relative p-5 rounded-2xl border transition-all hover:bg-white/[0.02] ${getSeverityStyle(item.type)}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg shrink-0 ${item.type === 'danger' ? 'bg-danger/20' : 'bg-white/5'}`}>
                        {getSourceIcon(item.source)}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{item.source}</span>
                            <span className="w-1 h-1 rounded-full bg-white/20" />
                            <div className="flex items-center gap-1 text-[10px] opacity-40">
                              <MapPin className="w-2.5 h-2.5" />
                              {item.location}
                            </div>
                          </div>
                          <span className="text-[10px] font-mono opacity-40">{item.timestamp}</span>
                        </div>
                        <p className="text-sm font-medium text-white/90 leading-relaxed">
                          {item.message}
                        </p>
                      </div>
                      
                      <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-1.5 rounded-md bg-white/5 hover:bg-safe/20 text-white/40 hover:text-safe transition-colors">
                           <CheckCircle2 className="w-4 h-4" />
                         </button>
                         <button className="p-1.5 rounded-md bg-white/5 hover:bg-danger/20 text-white/40 hover:text-danger transition-colors">
                           <AlertCircle className="w-4 h-4" />
                         </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
           </div>
        </div>
      </div>
    </div>
  );
}
