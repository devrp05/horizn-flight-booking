import React, { useState } from 'react';
import { X, CloudSun, PlaneTakeoff, PlaneLanding, ArrowLeftRight } from 'lucide-react';
import { formatDate } from '../utils/formatters';

export default function WeatherModal({ flight, weatherData, onClose }) {
  const [activeLeg, setActiveLeg] = useState('outbound'); // 'outbound' | 'return'

  if (!flight || !weatherData) return null;

  const { outbound, return_leg, mode_label } = weatherData;
  const currentLegData = activeLeg === 'outbound' ? outbound : return_leg;

  const { origin, destination } = currentLegData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden transform transition-all">
        
        {/* Header */}
        <div className="bg-indigo-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white">
              <CloudSun className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Route Weather Forecast</h3>
              <p className="text-xs text-indigo-300">
                {flight.airline} #{flight.flight_number} • {mode_label}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Leg Selection Tabs: Outbound vs Return */}
        <div className="bg-slate-100 p-2 border-b border-slate-200 flex items-center justify-center gap-2">
          <button
            onClick={() => setActiveLeg('outbound')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeLeg === 'outbound'
                ? 'bg-indigo-950 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <PlaneTakeoff className="w-3.5 h-3.5 text-orange-400" />
            <span>Outbound Flight (ATL ✈ AMS)</span>
          </button>

          <button
            onClick={() => setActiveLeg('return')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeLeg === 'return'
                ? 'bg-indigo-950 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <PlaneLanding className="w-3.5 h-3.5 text-orange-400" />
            <span>Return Flight (AMS ✈ ATL)</span>
          </button>
        </div>

        {/* Simplified Weather Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Takeoff Card */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 mb-4">
              <PlaneTakeoff className="w-5 h-5 text-indigo-600" />
              <div>
                <div className="text-sm font-extrabold text-indigo-950">
                  {origin.airport_code} ({origin.city_name})
                </div>
                <div className="text-xs text-slate-500">{origin.action_label}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-semibold">Temperature:</span>
                <span className="text-2xl font-black text-indigo-950">
                  {origin.temp_f}°F <span className="text-sm font-bold text-slate-500">({origin.temp_c}°C)</span>
                </span>
              </div>

              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold">Condition:</span>
                <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <CloudSun className="w-4 h-4 text-orange-500" />
                  {origin.condition}
                </span>
              </div>

              <div className="text-[11px] text-slate-400 font-medium text-right">
                Local Time: {origin.local_time_label}
              </div>
            </div>
          </div>

          {/* Touchdown Card */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 mb-4">
              <PlaneLanding className="w-5 h-5 text-orange-500" />
              <div>
                <div className="text-sm font-extrabold text-indigo-950">
                  {destination.airport_code} ({destination.city_name})
                </div>
                <div className="text-xs text-slate-500">{destination.action_label}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-semibold">Temperature:</span>
                <span className="text-2xl font-black text-indigo-950">
                  {destination.temp_c}°C <span className="text-sm font-bold text-slate-500">({destination.temp_f}°F)</span>
                </span>
              </div>

              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold">Condition:</span>
                <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <CloudSun className="w-4 h-4 text-orange-500" />
                  {destination.condition}
                </span>
              </div>

              <div className="text-[11px] text-slate-400 font-medium text-right">
                Local Time: {destination.local_time_label}
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white font-bold text-xs transition"
          >
            Close
          </button>
        </div>

      </div>

    </div>
  );
}
