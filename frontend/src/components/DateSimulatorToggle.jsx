import React from 'react';
import { CloudSun, BarChart3, Info } from 'lucide-react';

export default function DateSimulatorToggle({ weatherMode, setWeatherMode }) {
  return (
    <div className="my-6 max-w-6xl mx-auto bg-indigo-950 rounded-2xl p-5 text-white shadow-md border border-indigo-900 relative overflow-hidden">
      
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
        
        {/* Feature Description */}
        <div className="space-y-1 max-w-xl">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <CloudSun className="w-5 h-5 text-orange-400" />
            Flight Weather Sync (ATL ✈ AMS)
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Flights &gt;14 days out display seasonal climate averages. As departure approaches (≤14 days), live hourly takeoff and landing weather forecasts are displayed.
          </p>
        </div>

        {/* Demo Mode Selector Toggle */}
        <div className="bg-indigo-900/90 p-1 rounded-xl border border-indigo-700 flex items-center gap-1 self-start lg:self-center">
          
          <button
            type="button"
            onClick={() => setWeatherMode('auto')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              weatherMode === 'auto'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>Auto Mode</span>
          </button>

          <button
            type="button"
            onClick={() => setWeatherMode('live')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              weatherMode === 'live'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <CloudSun className="w-3.5 h-3.5" />
            <span>Live Forecast</span>
          </button>

          <button
            type="button"
            onClick={() => setWeatherMode('seasonal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              weatherMode === 'seasonal'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Seasonal Averages</span>
          </button>

        </div>

      </div>
    </div>
  );
}
