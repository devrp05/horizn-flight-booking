import React from 'react';

export default function SkeletonLoader({ count = 3 }) {
  return (
    <div className="space-y-4 max-w-6xl mx-auto">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 animate-pulse space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 w-32 bg-slate-200 rounded"></div>
            <div className="h-4 w-20 bg-slate-200 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="h-10 bg-slate-200 rounded"></div>
            <div className="h-10 bg-slate-200 rounded"></div>
            <div className="h-10 bg-slate-200 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
