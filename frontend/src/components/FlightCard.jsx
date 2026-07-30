import React, { useState, useEffect } from 'react';
import { Plane, CloudSun, Clock, ArrowRight } from 'lucide-react';
import { formatTime, formatDate, formatDuration, formatCurrency, getAirlineTheme } from '../utils/formatters';
import { apiService } from '../services/api';

export default function FlightCard({
  flight,
  weatherMode,
  returnDate,
  onSelectFlight,
  onOpenWeatherModal
}) {
  const [weatherData, setWeatherData] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(true);

  const airlineTheme = getAirlineTheme(flight.airline_code);

  useEffect(() => {
    let isMounted = true;
    const fetchWeather = async () => {
      setLoadingWeather(true);
      const res = await apiService.getWeatherForFlight(flight.id, weatherMode, returnDate);
      if (isMounted && res.success) {
        setWeatherData(res.data);
      }
      if (isMounted) setLoadingWeather(false);
    };

    fetchWeather();
    return () => { isMounted = false; };
  }, [flight.id, weatherMode, returnDate]);

  const outboundWeather = weatherData?.outbound;

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200/90 overflow-hidden transition-all duration-200 group">
      
      {/* Top Bar: Airline info & Cabin badge */}
      <div className="bg-slate-50/70 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
        
        <div className="flex items-center space-x-3">
          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${airlineTheme.bg}`}>
            {airlineTheme.badge}
          </span>
          <span className="font-bold text-slate-800 text-sm">{flight.airline}</span>
          <span className="text-xs text-slate-400 font-mono">#{flight.flight_number}</span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
            {flight.cabin_class}
          </span>
          {flight.seats_available <= 10 && (
            <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              Only {flight.seats_available} seats left
            </span>
          )}
        </div>

      </div>

      {/* Main Card Body */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Flight Times & Routing (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-2 items-center text-center sm:text-left">
            
            {/* Origin Departure */}
            <div>
              <div className="text-2xl font-extrabold text-indigo-950">
                {formatTime(flight.departure_time)}
              </div>
              <div className="text-sm font-bold text-slate-700">{flight.origin_code}</div>
              <div className="text-xs text-slate-500">{flight.origin_city}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{formatDate(flight.departure_time)}</div>
            </div>

            {/* Flight Path Graphic */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mb-1">
                <Clock className="w-3 h-3 text-slate-400" />
                {formatDuration(flight.duration_minutes)}
              </span>
              
              <div className="w-full flex items-center justify-center my-1 relative">
                <div className="w-full h-0.5 bg-slate-200"></div>
                <div className="absolute bg-white p-1 rounded-full border border-slate-300">
                  <Plane className="w-3.5 h-3.5 text-orange-500 transform rotate-90" />
                </div>
              </div>

              <span className="text-[11px] font-semibold text-slate-600">
                {flight.stops === 0 ? (
                  <span className="text-emerald-600 font-bold">Nonstop</span>
                ) : (
                  <span className="text-amber-600 font-medium">{flight.stops} Stop</span>
                )}
              </span>
            </div>

            {/* Destination Arrival */}
            <div>
              <div className="text-2xl font-extrabold text-indigo-950">
                {formatTime(flight.arrival_time)}
              </div>
              <div className="text-sm font-bold text-slate-700">{flight.destination_code}</div>
              <div className="text-xs text-slate-500">{flight.destination_city}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{formatDate(flight.arrival_time)}</div>
            </div>

          </div>

          {/* Simplified Weather Sync Essential Widget (3 cols) */}
          <div className="lg:col-span-3 bg-slate-50/80 rounded-xl p-3 border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                <CloudSun className="w-3.5 h-3.5 text-orange-500" />
                Weather Sync
              </span>
              {weatherData && (
                <span className="text-[10px] font-semibold text-indigo-700">
                  {weatherData.mode_label.includes('Hourly') ? 'Live' : 'Seasonal'}
                </span>
              )}
            </div>

            {loadingWeather ? (
              <div className="py-2 text-center text-xs text-slate-400 animate-pulse">
                Loading weather...
              </div>
            ) : outboundWeather ? (
              <div className="space-y-1.5 text-xs">
                {/* Takeoff */}
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">ATL Takeoff:</span>
                  <span className="font-bold text-slate-900">
                    {outboundWeather.origin.temp_f}°F • {outboundWeather.origin.condition}
                  </span>
                </div>
                {/* Touchdown */}
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">AMS Touchdown:</span>
                  <span className="font-bold text-slate-900">
                    {outboundWeather.destination.temp_c}°C • {outboundWeather.destination.condition}
                  </span>
                </div>

                <button
                  onClick={() => onOpenWeatherModal(flight, weatherData)}
                  className="w-full mt-2 text-[11px] font-semibold text-orange-600 hover:text-orange-700 py-1 rounded bg-white hover:bg-orange-50 border border-orange-200 transition text-center"
                >
                  View Outbound & Return Weather
                </button>
              </div>
            ) : (
              <div className="text-xs text-slate-400">Weather unavailable</div>
            )}
          </div>

          {/* Price & CTA Action (2 cols) */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-end justify-center pt-2 lg:pt-0 lg:border-l lg:border-slate-100 lg:pl-4">
            <div className="text-xs text-slate-400 font-medium">Per Passenger</div>
            <div className="text-2xl font-black text-indigo-950">
              {formatCurrency(flight.price)}
            </div>

            <button
              onClick={() => onSelectFlight(flight, weatherData)}
              className="w-full mt-3 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-1.5"
            >
              <span>Book Flight</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
