import React from 'react';
import { SlidersHorizontal, ArrowUpDown, DollarSign } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function FlightFilterBar({
  filters,
  setFilters,
  totalResultsCount
}) {
  const airlines = [
    'All',
    'Delta Air Lines',
    'KLM Royal Dutch Airlines',
    'Air France',
    'United Airlines',
    'Lufthansa',
    'British Airways'
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      
      {/* Results Count & Title */}
      <div className="flex items-center space-x-2 text-slate-700 font-medium text-sm w-full md:w-auto">
        <SlidersHorizontal className="w-4 h-4 text-indigo-950" />
        <span>
          Showing <strong className="text-indigo-950 font-bold">{totalResultsCount}</strong> Available Flights
        </span>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        
        {/* Airline Selector */}
        <div className="flex items-center space-x-1.5 text-xs bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
          <span className="text-slate-500 font-semibold">Airline:</span>
          <select
            value={filters.airline || 'All'}
            onChange={(e) => setFilters({ ...filters, airline: e.target.value })}
            className="bg-transparent font-medium text-slate-800 focus:outline-none cursor-pointer"
          >
            {airlines.map((a) => (
              <option key={a} value={a}>
                {a === 'All' ? 'All Carriers' : a}
              </option>
            ))}
          </select>
        </div>

        {/* Stops Filter */}
        <div className="flex items-center space-x-1.5 text-xs bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
          <span className="text-slate-500 font-semibold">Stops:</span>
          <select
            value={filters.stops === undefined ? 'All' : filters.stops}
            onChange={(e) => {
              const val = e.target.value;
              setFilters({ ...filters, stops: val === 'All' ? undefined : Number(val) });
            }}
            className="bg-transparent font-medium text-slate-800 focus:outline-none cursor-pointer"
          >
            <option value="All">Any Stops</option>
            <option value="0">Nonstop Only</option>
            <option value="1">1 Stop</option>
          </select>
        </div>

        {/* Price Filter */}
        <div className="flex items-center space-x-2 text-xs bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
          <DollarSign className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-500 font-semibold">Max Price:</span>
          <span className="font-bold text-indigo-950">{formatCurrency(filters.maxPrice || 3000)}</span>
          <input
            type="range"
            min="600"
            max="3000"
            step="100"
            value={filters.maxPrice || 3000}
            onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-20 accent-orange-500 cursor-pointer"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-1.5 text-xs bg-indigo-950 text-white px-3 py-1.5 rounded-lg shadow-sm">
          <ArrowUpDown className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-semibold text-slate-200">Sort:</span>
          <select
            value={filters.sortBy || 'departure_time'}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            className="bg-transparent font-semibold text-white focus:outline-none cursor-pointer"
          >
            <option value="departure_time" className="bg-indigo-950 text-white">Departure Time</option>
            <option value="price_asc" className="bg-indigo-950 text-white">Price: Low to High</option>
            <option value="price_desc" className="bg-indigo-950 text-white">Price: High to Low</option>
            <option value="duration" className="bg-indigo-950 text-white">Flight Duration</option>
          </select>
        </div>

      </div>

    </div>
  );
}
