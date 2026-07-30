import React from 'react';
import { SearchX, RefreshCw } from 'lucide-react';

export default function EmptyState({ onReset }) {
  return (
    <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto my-8">
      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-orange-500">
        <SearchX className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-indigo-950 mb-1">No Flights Match Your Filters</h3>
      <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
        Try adjusting your price ceiling, cabin class preference, or date selection to see available ATL → AMS flights.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-2.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white font-bold text-xs shadow-md transition inline-flex items-center gap-1.5"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Reset Search Filters</span>
      </button>
    </div>
  );
}
