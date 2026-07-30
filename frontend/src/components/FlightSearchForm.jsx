import React from 'react';
import { PlaneTakeoff, PlaneLanding, Calendar, Armchair, Search, RefreshCw } from 'lucide-react';

export default function FlightSearchForm({
  searchParams,
  setSearchParams,
  onSearch,
  onReset
}) {
  const quickDates = [
    { label: 'Aug 05 - Aug 12', dep: '2026-08-05', ret: '2026-08-12' },
    { label: 'Aug 12 - Aug 19', dep: '2026-08-12', ret: '2026-08-19' },
    { label: 'Aug 20 - Aug 27', dep: '2026-08-20', ret: '2026-08-27' },
    { label: 'Sep 02 - Sep 09', dep: '2026-09-02', ret: '2026-09-09' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200/80 p-6 sm:p-8 -mt-10 relative z-20 max-w-6xl mx-auto">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
        className="space-y-6"
      >
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
          <div>
            <h2 className="text-xl font-bold text-indigo-950 flex items-center gap-2">
              <Search className="w-5 h-5 text-orange-500" />
              Search Transatlantic Flights
            </h2>
          </div>

          {/* Quick Date Shortcuts */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400">Sample Dates:</span>
            <div className="flex gap-1.5 flex-wrap">
              {quickDates.map((qd) => (
                <button
                  key={qd.dep}
                  type="button"
                  onClick={() => setSearchParams({ ...searchParams, date: qd.dep, returnDate: qd.ret })}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    searchParams.date === qd.dep
                      ? 'bg-indigo-950 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {qd.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          {/* Origin */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 focus-within:border-indigo-600 transition">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <PlaneTakeoff className="w-3.5 h-3.5 text-indigo-600" />
              From
            </label>
            <select
              value={searchParams.origin || 'ATL'}
              onChange={(e) => setSearchParams({ ...searchParams, origin: e.target.value })}
              className="w-full bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer text-sm"
            >
              <option value="ATL">Atlanta (ATL)</option>
            </select>
          </div>

          {/* Destination */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 focus-within:border-indigo-600 transition">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <PlaneLanding className="w-3.5 h-3.5 text-orange-500" />
              To
            </label>
            <select
              value={searchParams.destination || 'AMS'}
              onChange={(e) => setSearchParams({ ...searchParams, destination: e.target.value })}
              className="w-full bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer text-sm"
            >
              <option value="AMS">Amsterdam (AMS)</option>
            </select>
          </div>

          {/* Departure Date */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 focus-within:border-indigo-600 transition">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              Departure
            </label>
            <input
              type="date"
              value={searchParams.date || ''}
              onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
              className="w-full bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer text-xs"
            />
          </div>

          {/* Return Date */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 focus-within:border-indigo-600 transition">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-orange-500" />
              Return Date
            </label>
            <input
              type="date"
              value={searchParams.returnDate || ''}
              onChange={(e) => setSearchParams({ ...searchParams, returnDate: e.target.value })}
              className="w-full bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer text-xs"
            />
          </div>

          {/* Cabin Class */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 focus-within:border-indigo-600 transition">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Armchair className="w-3.5 h-3.5 text-indigo-600" />
              Cabin Class
            </label>
            <select
              value={searchParams.cabin_class || 'All'}
              onChange={(e) => setSearchParams({ ...searchParams, cabin_class: e.target.value })}
              className="w-full bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer text-sm"
            >
              <option value="All">All Classes</option>
              <option value="Economy">Economy</option>
              <option value="Premium Economy">Premium Economy</option>
              <option value="Business">Business</option>
            </select>
          </div>

        </div>

        {/* Buttons Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-indigo-950 hover:bg-slate-100 transition flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Filters
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/30 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Search Flights</span>
          </button>
        </div>

      </form>
    </div>
  );
}
