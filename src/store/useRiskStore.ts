import { create } from 'zustand';

export type TimeRange = 'now' | '24h' | '48h' | '72h';

export interface SensorNodeData {
  id: string;
  name: string;
  position: [number, number];
  baseWaterLevel: number;
  statusThresholds: {
    warning: number;
    alert: number;
  };
}

export const SENSOR_NODES: SensorNodeData[] = [
  {
    id: "JAKARTA_NORTH_01",
    name: "Pluit Reservoir",
    position: [-6.1214, 106.7741],
    baseWaterLevel: 6.8,
    statusThresholds: { warning: 0.9, alert: 1.3 }
  },
  {
    id: "JAKARTA_WEST_02",
    name: "Kuningan Station",
    position: [-6.2383, 106.8124],
    baseWaterLevel: 1.2,
    statusThresholds: { warning: 1.2, alert: 2.0 }
  },
  {
    id: "JAKARTA_SOUTH_05",
    name: "Tanjung Priok Node",
    position: [-6.1100, 106.8800],
    baseWaterLevel: 3.2,
    statusThresholds: { warning: 1.0, alert: 1.7 }
  },
  {
    id: "JAKARTA_CENTRAL_04",
    name: "Monas Area (Central)",
    position: [-6.1821, 106.8329],
    baseWaterLevel: 0.4,
    statusThresholds: { warning: 1.7, alert: 2.5 }
  }
];

interface RiskState {
  timeRange: TimeRange;
  threatLevel: number;
  confidence: number;
  selectedRegion: string | null;
  aiStatus: 'active' | 'syncing' | 'alert';
  lastUpdate: string;
  showCards: boolean;
  
  // Layer States
  layers: {
    infrastructure: boolean;
    vulnerability: boolean;
    historical: boolean;
  };
  activeView: 'overview' | 'risk-map' | 'alerts' | 'live' | 'settings';
  
  // Alert Configuration
  alertConfig: {
    channels: {
      sms: boolean;
      whatsapp: boolean;
      email: boolean;
      push: boolean;
    };
    aiAutonomy: number; // 0-100
    sensitivity: 'low' | 'balanced' | 'high';
    autoEvac: boolean;
  };

  // Actions
  toggleCards: () => void;
  setTimeRange: (range: TimeRange) => void;
  setSelectedRegion: (region: string | null) => void;
  setThreatData: (level: number, confidence: number) => void;
  setAIStatus: (status: 'active' | 'syncing' | 'alert') => void;
  toggleLayer: (layer: keyof RiskState['layers']) => void;
  setActiveView: (view: RiskState['activeView']) => void;
  setAlertConfig: (config: Partial<RiskState['alertConfig']>) => void;
  updateHeartbeat: () => void;
}

export const useRiskStore = create<RiskState>((set) => ({
  timeRange: 'now',
  threatLevel: 78,
  confidence: 94,
  selectedRegion: null,
  aiStatus: 'active',
  lastUpdate: new Date().toLocaleTimeString(),
  layers: {
    infrastructure: true,
    vulnerability: false,
    historical: false,
  },
  activeView: 'overview',
  alertConfig: {
    channels: {
      sms: true,
      whatsapp: true,
      email: false,
      push: true,
    },
    aiAutonomy: 65,
    sensitivity: 'balanced',
    autoEvac: false,
  },

  setTimeRange: (timeRange) => set((state) => {
    const baseThreat = { now: 78, "24h": 84, "48h": 91, "72h": 98 }[timeRange];
    return { 
        timeRange,
        threatLevel: baseThreat + (Math.random() * 2 - 1)
    };
  }),
  setSelectedRegion: (selectedRegion) => set({ selectedRegion }),
  setThreatData: (threatLevel, confidence) => set({ threatLevel, confidence }),
  setAIStatus: (aiStatus) => set({ aiStatus }),
  toggleLayer: (layer) => set((state) => ({
    layers: { ...state.layers, [layer]: !state.layers[layer] }
  })),
  setActiveView: (activeView) => set({ activeView }),
  setAlertConfig: (config) => set((state) => ({
    alertConfig: { ...state.alertConfig, ...config }
  })),
  updateHeartbeat: () => set((state) => {
    const baseThreat = { now: 78, "24h": 84, "48h": 91, "72h": 98 }[state.timeRange];
    return { 
      lastUpdate: new Date().toLocaleTimeString(),
      // Simulate minor fluctuations around the time-based baseline
      threatLevel: Math.min(100, Math.max(0, baseThreat + (Math.random() * 4 - 2))),
      confidence: Math.min(100, Math.max(90, 94 + (Math.random() * 2 - 1)))
    };
  }),
  showCards: true,
  toggleCards: () => set((state) => ({ showCards: !state.showCards })),
}));
