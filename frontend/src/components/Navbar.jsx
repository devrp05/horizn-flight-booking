import React from 'react';
import { Plane, Ticket, Wifi, WifiOff, Loader2 } from 'lucide-react';

export default function Navbar({ serverStatus, onOpenLookup, activeTab, setActiveTab }) {
  return (
    <header className="sticky top-0 z-40 bg-indigo-950 text-white shadow-md border-b border-indigo-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Route Tag */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('search')}>
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Plane className="w-6 h-6 text-white transform -rotate-45" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-2xl font-bold tracking-tight text-white font-sans">
                  Horizn<span className="text-orange-500">.</span>
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-900/80 text-orange-400 font-medium border border-indigo-700/50">
                  ATL ✈ AMS
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider font-medium uppercase">
                Transatlantic Flight Search
              </p>
            </div>
          </div>

          {/* Right Actions & Health Badge */}
          <div className="flex items-center space-x-3">
            {/* Server Status indicator */}
            <div className="hidden sm:flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-900/90 border border-indigo-800">
              {serverStatus === 'checking' && (
                <>
                  <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin mr-1.5" />
                  <span className="text-amber-300">Connecting to server...</span>
                </>
              )}
              {serverStatus === 'online' && (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                  <span className="text-emerald-300">Backend Live</span>
                </>
              )}
              {serverStatus === 'offline' && (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-rose-400 mr-1.5" />
                  <span className="text-rose-300">Offline Mode</span>
                </>
              )}
            </div>

            {/* PNR Lookup Button */}
            <button
              onClick={onOpenLookup}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-indigo-900 hover:bg-indigo-800 text-slate-200 hover:text-white text-xs font-semibold border border-indigo-700 transition shadow-sm"
            >
              <Ticket className="w-4 h-4 text-orange-400" />
              <span>Find Booking</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
