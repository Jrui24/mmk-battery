import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BatteryCharging } from 'lucide-react';

interface BatteryState {
  label: string;
  time: string;
  colorClass: string;
  level: number; // 0-100 for visual representation
}

const batteryStates: BatteryState[] = [
  {
    label: 'Full',
    time: 'About 15~20 hours',
    colorClass: 'bg-emerald-500',
    level: 100,
  },
  {
    label: 'High',
    time: 'About 10~15 hours',
    colorClass: 'bg-emerald-400',
    level: 75,
  },
  {
    label: 'Medium',
    time: 'About 3~10 hours',
    colorClass: 'bg-amber-400',
    level: 50,
  },
  {
    label: 'Low',
    time: 'Less than 3 hours',
    colorClass: 'bg-orange-500',
    level: 25,
  },
  {
    label: 'Charge required',
    time: 'Less than 1 hour',
    colorClass: 'bg-rose-500',
    level: 10,
  },
];

export default function BatteryLevelPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-200">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200/50">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <button className="p-2 -ml-2 rounded-full hover:bg-zinc-200/50 transition-colors active:scale-95">
            <ArrowLeft className="w-5 h-5 text-zinc-600" />
          </button>
          <h1 className="text-base font-normal tracking-tight">Battery Guide</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-8">
        
        {/* Intro Text */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-normal tracking-tight text-zinc-900 mb-2">
            Power Reference
          </h2>
          <p className="text-sm text-zinc-500 font-light leading-relaxed">
            Use this guide to estimate remaining recording time based on the LED indicator.
          </p>
        </motion.div>

        {/* Battery States List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-light text-zinc-400 uppercase tracking-wider px-4 mb-2">
            <span>Status</span>
            <span>Est. Duration</span>
          </div>
          
          {batteryStates.map((state, index) => (
            <motion.div
              key={state.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
              className="group relative bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 hover:border-zinc-200 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Visual Indicator Container */}
                  <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-zinc-50 border border-zinc-100 group-hover:bg-zinc-100 transition-colors">
                     {/* Colored Dot */}
                     <div className={`w-3 h-3 rounded-full ${state.colorClass} shadow-sm`} />
                  </div>
                  
                  <div className="flex flex-col justify-center">
                    <span className="text-sm font-normal text-zinc-900">
                      {state.label}
                    </span>
                    {/* Visual Bar for Battery Level */}
                    <div className="w-20 h-1.5 bg-zinc-100 rounded-full mt-1.5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${state.level}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                        className={`h-full rounded-full ${state.colorClass}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="text-right">
                   <span className="text-sm font-light text-zinc-500 tabular-nums block">
                    {state.time.replace('About ', '').replace('Less than ', '< ')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 p-5 bg-zinc-100/50 rounded-2xl border border-zinc-100/50"
        >
          <div className="flex gap-3 items-start">
            <div className="p-2 bg-white rounded-full shadow-sm shrink-0">
               <BatteryCharging className="w-4 h-4 text-zinc-500" />
            </div>
            <div className="space-y-3 pt-1">
              <p className="text-xs text-zinc-500 font-light leading-relaxed">
                <strong className="text-zinc-900 font-normal block mb-1">Performance Specs</strong>
                Memoket supports up to <span className="text-zinc-900 font-normal">20 hours</span> of continuous recording and <span className="text-zinc-900 font-normal">40 days</span> of standby time.
              </p>
              <div className="h-px w-full bg-zinc-200/50 my-2" />
              <p className="text-xs text-zinc-500 font-light leading-relaxed">
                <strong className="text-zinc-900 font-normal block mb-1">Pro Tip</strong>
                For the most accurate reading, check the battery percentage directly in the app when your device is connected via Bluetooth.
              </p>
            </div>
          </div>
        </motion.div>

      </main>
    </div>
  );
}
