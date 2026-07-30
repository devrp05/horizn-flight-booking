import React, { useState } from 'react';
import { X, Search, Ticket, AlertCircle, Loader2 } from 'lucide-react';
import { apiService } from '../services/api';

export default function BookingLookupModal({ onClose, onFoundBooking }) {
  const [reference, setReference] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!reference.trim()) return;

    setErrorMsg('');
    setLoading(true);

    const res = await apiService.getBookingByReference(reference.trim());
    setLoading(false);

    if (res.success) {
      onFoundBooking(res.data);
      onClose();
    } else {
      setErrorMsg(res.error || `No booking found for reference "${reference}".`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-indigo-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Ticket className="w-5 h-5 text-orange-400" />
            <h3 className="text-lg font-bold text-white">Find Existing Booking</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleLookup} className="p-6 space-y-4">
          <p className="text-xs text-slate-500">
            Enter your 6-character PNR reference code (e.g., <strong className="text-indigo-950 font-mono">HZ9K42</strong>) to retrieve your ticket.
          </p>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              PNR Booking Reference Code
            </label>
            <input
              type="text"
              placeholder="e.g. HZ9K42"
              maxLength={8}
              value={reference}
              onChange={(e) => setReference(e.target.value.toUpperCase())}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 text-center text-lg font-mono font-extrabold tracking-widest text-slate-900 focus:outline-none uppercase"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-orange-500/20 transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Searching Database...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Retrieve Booking Ticket</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
