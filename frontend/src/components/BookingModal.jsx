import React, { useState } from 'react';
import { X, User, Mail, Phone, Armchair, ShieldCheck, Lock, AlertCircle, Loader2, ArrowRight, Plane } from 'lucide-react';
import { formatTime, formatDate, formatCurrency } from '../utils/formatters';
import { apiService } from '../services/api';

export default function BookingModal({ flight, weatherData, onClose, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    passenger_name: '',
    passenger_email: '',
    passenger_phone: '',
    seat_number: '14B'
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const seatsList = ['12A', '12B', '14B', '14C', '16F', '18A', '4A (Business)', '4F (Business)'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Validation
    if (!formData.passenger_name.trim()) {
      setErrorMessage('Please enter the passenger\'s full name.');
      return;
    }
    if (!formData.passenger_email.trim() || !formData.passenger_email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.passenger_phone.trim()) {
      setErrorMessage('Please enter a contact phone number.');
      return;
    }

    setLoading(true);

    const payload = {
      flight_id: flight.id,
      passenger_name: formData.passenger_name.trim(),
      passenger_email: formData.passenger_email.trim(),
      passenger_phone: formData.passenger_phone.trim(),
      seat_number: formData.seat_number
    };

    const res = await apiService.createBooking(payload);

    setLoading(false);

    if (res.success) {
      onBookingSuccess(res.data);
    } else {
      setErrorMessage(res.error || 'Failed to complete booking. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden transform transition-all">
        
        {/* Header */}
        <div className="bg-indigo-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold">
              <Plane className="w-5 h-5 transform -rotate-45" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Passenger Details</h3>
              <p className="text-xs text-indigo-300">
                {flight.airline} #{flight.flight_number} • {flight.origin_code} ✈ {flight.destination_code}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Itinerary Summary Bar */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-500 font-medium">Departure: </span>
            <strong className="text-slate-800">{formatDate(flight.departure_time)} at {formatTime(flight.departure_time)}</strong>
          </div>
          <div>
            <span className="text-slate-500 font-medium">Total Fare: </span>
            <strong className="text-orange-600 text-sm font-extrabold">{formatCurrency(flight.price)}</strong>
          </div>
        </div>

        {/* Error Banner if submit fails */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Passenger Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-indigo-600" />
              Full Passenger Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Eleanor Vance"
              value={formData.passenger_name}
              onChange={(e) => setFormData({ ...formData, passenger_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 text-sm font-medium text-slate-900 focus:outline-none transition"
              required
            />
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-indigo-600" />
              Email Address (For PNR Confirmation) *
            </label>
            <input
              type="email"
              placeholder="e.g. eleanor.vance@example.com"
              value={formData.passenger_email}
              onChange={(e) => setFormData({ ...formData, passenger_email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 text-sm font-medium text-slate-900 focus:outline-none transition"
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-indigo-600" />
              Contact Phone Number *
            </label>
            <input
              type="tel"
              placeholder="e.g. +1 (404) 555-0198"
              value={formData.passenger_phone}
              onChange={(e) => setFormData({ ...formData, passenger_phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 text-sm font-medium text-slate-900 focus:outline-none transition"
              required
            />
          </div>

          {/* Seat Preference */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Armchair className="w-3.5 h-3.5 text-orange-500" />
              Select Seat Preference
            </label>
            <select
              value={formData.seat_number}
              onChange={(e) => setFormData({ ...formData, seat_number: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 text-sm font-medium text-slate-900 focus:outline-none transition cursor-pointer"
            >
              {seatsList.map((seat) => (
                <option key={seat} value={seat}>
                  Seat {seat} ({flight.cabin_class})
                </option>
              ))}
            </select>
          </div>

          {/* Minimal info notice */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] text-slate-500 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Minimal info captured for flight reservation demo. No payment or passport required.</span>
          </div>

          {/* Buttons */}
          <div className="pt-2 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-orange-500/20 transition flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Booking...</span>
                </>
              ) : (
                <>
                  <span>Complete Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
}
