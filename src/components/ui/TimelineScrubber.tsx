"use client";

import * as Slider from "@radix-ui/react-slider";
import { useRiskStore, TimeRange } from "@/store/useRiskStore";
import { Clock } from "lucide-react";

export function TimelineScrubber() {
  const { timeRange, setTimeRange } = useRiskStore();

  const values: TimeRange[] = ["now", "24h", "48h", "72h"];
  const currentIndex = values.indexOf(timeRange);

  const handleChange = (val: number[]) => {
    setTimeRange(values[val[0]]);
  };

  return (
    <div className="fixed bottom-10 right-20 z-[1000] w-[500px] max-w-[90vw]">
      <div className="glass-panel p-6 rounded-2xl flex flex-col gap-6">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-white uppercase tracking-tight">Predictive Timeline</span>
            </div>
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                <span className="text-[10px] font-mono font-bold text-primary">PROJECTING: {timeRange.toUpperCase()}</span>
            </div>
        </div>

        <div className="relative pt-2 pb-6">
            <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                defaultValue={[0]}
                max={3}
                step={1}
                value={[currentIndex]}
                onValueChange={handleChange}
            >
                <Slider.Track className="bg-white/5 relative grow rounded-full h-[6px]">
                    <Slider.Range className="absolute bg-primary rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb
                    className="block w-5 h-5 bg-primary shadow-[0_0_15px_rgba(0,209,255,0.5)] rounded-full hover:bg-white focus:outline-none transition-colors cursor-grab active:cursor-grabbing border-2 border-white"
                    aria-label="Timeline"
                />
            </Slider.Root>
            
            <div className="absolute top-10 left-0 right-0 flex justify-between px-1">
                {values.map((v, i) => (
                    <div key={v} className="flex flex-col items-center gap-2">
                        <div className={`w-[1px] h-2 ${i <= currentIndex ? 'bg-primary' : 'bg-white/10'}`} />
                        <span className={`text-[10px] font-mono transition-colors ${i === currentIndex ? 'text-primary' : 'text-white/40'}`}>
                            {v.toUpperCase()}
                        </span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
