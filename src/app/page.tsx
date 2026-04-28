"use client";

import dynamic from "next/dynamic";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/ui/Topbar";
import { RiskSidebar } from "@/components/ui/RiskSidebar";
import { TimelineScrubber } from "@/components/ui/TimelineScrubber";
import { useRiskStore } from "@/store/useRiskStore";
import { AnimatePresence, motion } from "framer-motion";
import { OverviewSection } from "@/components/dashboard/OverviewSection";
import { AlertConfigView } from "@/components/dashboard/AlertConfigView";
import { LiveFeedView } from "@/components/dashboard/LiveFeedView";
import { SettingsView } from "@/components/dashboard/SettingsView";

// Dynamically import MapCanvas to prevent Leaflet SSR issues
const MapCanvas = dynamic(() => import("@/components/map/MapCanvas"), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-background animate-pulse" />
});

export default function Home() {
  const { showCards, activeView } = useRiskStore();
  const isRiskMap = activeView === 'risk-map';

  return (
    <div className="flex w-screen h-screen bg-background overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar />

      <main className="relative flex-1 h-screen overflow-hidden" 
            style={{ 
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }}>
        {/* Floating Status Bar */}
        <Topbar />

        <AnimatePresence mode="wait">
          {activeView === 'overview' ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full h-full"
            >
              <OverviewSection />
            </motion.div>
          ) : activeView === 'alerts' ? (
            <motion.div
              key="alerts"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="w-full h-full"
            >
              <AlertConfigView />
            </motion.div>
          ) : activeView === 'live' ? (
            <motion.div
              key="live"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full h-full"
            >
              <LiveFeedView />
            </motion.div>
          ) : activeView === 'settings' ? (
            <motion.div
              key="settings"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="w-full h-full"
            >
              <SettingsView />
            </motion.div>
          ) : isRiskMap ? (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full"
            >
              <MapCanvas />
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full flex items-center justify-center text-white/20 font-mono uppercase tracking-widest"
            >
              View under development...
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCards && isRiskMap && (
            <>
              {/* Analytics Floating Panel */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="absolute left-6 top-24 bottom-24 pointer-events-none flex flex-col z-[1000]"
              >
                  <div className="pointer-events-auto">
                      <RiskSidebar />
                  </div>
              </motion.div>

              {/* Timeline Controls */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="pointer-events-auto"
              >
                <TimelineScrubber />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Decorative Overlays */}
        <div className="pointer-events-none absolute inset-0 z-[500] ring-1 ring-inset ring-white/5" />
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-[400] opacity-50" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-[400] opacity-50" />
      </main>
    </div>
  );
}
