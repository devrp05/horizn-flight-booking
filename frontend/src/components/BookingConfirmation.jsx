import React from 'react';
import { CheckCircle2, Ticket, Plane, CloudSun, User, Calendar, Armchair, Printer, ArrowLeft, ShieldCheck } from 'lucide-react';
import { formatTime, formatDate, formatCurrency } from '../utils/formatters';

export default function BookingConfirmation({ bookingData, onDone }) {
  if (!bookingData) return null;

  const { booking_reference, passenger_name, passenger_email, passenger_phone, seat_number, total_price, flight } = bookingData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto my-10 px-4 animate-fadeIn">
      
      {/* Top Success Banner */}
      <div className="bg-emerald-600 rounded-3xl p-6 text-white text-center shadow-xl mb-8 relative overflow-hidden">
        <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">Booking Confirmed!</h2>
        <p className="text-sm text-emerald-100 mt-1 max-w-md mx-auto">
          Your transatlantic flight reservation has been issued and stored in the Horizn database.
        </p>
      </div>

      {/* Boarding Pass Ticket Card */}
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden print:shadow-none print:border-none">
        
        {/* Pass Header */}
        <div className="bg-indigo-950 px-8 py-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
              <Plane className="w-6 h-6 text-white transform -rotate-45" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight">Horizn<span className="text-orange-500">.</span></span>
              <p className="text-[11px] text-indigo-300 uppercase tracking-widest">Official Electronic Ticket</p>
            </div>
          </div>

          {/* PNR Code Pill */}
          <div className="bg-indigo-900/80 border border-indigo-700/70 px-4 py-2 rounded-2xl text-center">
            <div className="text-[10px] uppercase font-bold text-slate-400">PNR Reference Code</div>
            <div className="text-xl font-mono font-black text-orange-400 tracking-wider">
              {booking_reference}
            </div>
          </div>
        </div>

        {/* Ticket Body */}
        <div className="p-8 space-y-8">
          
          {/* Passenger Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Passenger Name</span>
              <span className="text-sm font-extrabold text-indigo-950 flex items-center gap-1.5">
                <User className="w-4 h-4 text-indigo-600" />
                {passenger_name}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Assigned Seat</span>
              <span className="text-sm font-extrabold text-indigo-950 flex items-center gap-1.5">
                <Armchair className="w-4 h-4 text-orange-500" />
                Seat {seat_number}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Cabin Class</span>
              <span className="text-sm font-extrabold text-indigo-950">
                {flight.cabin_class}
              </span>
            </div>
          </div>

          {/* Flight Details Route */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Flight Itinerary</span>
              <span className="text-xs font-bold text-indigo-950">{flight.airline} • #{flight.flight_number}</span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center sm:text-left items-center bg-slate-50/50 p-4 rounded-xl">
              <div>
                <div className="text-2xl font-black text-indigo-950">{flight.origin_code}</div>
                <div className="text-xs font-bold text-slate-700">{flight.origin_city}</div>
                <div className="text-xs text-indigo-600 font-semibold">{formatTime(flight.departure_time)}</div>
                <div className="text-[11px] text-slate-400">{formatDate(flight.departure_time)}</div>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-[11px] font-semibold text-slate-400 mb-1">Nonstop</span>
                <div className="w-full h-0.5 bg-slate-300 relative flex items-center justify-center">
                  <Plane className="w-4 h-4 text-orange-500 transform rotate-90 bg-white p-0.5 rounded-full border border-slate-300" />
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-black text-indigo-950">{flight.destination_code}</div>
                <div className="text-xs font-bold text-slate-700">{flight.destination_city}</div>
                <div className="text-xs text-indigo-600 font-semibold">{formatTime(flight.arrival_time)}</div>
                <div className="text-[11px] text-slate-400">{formatDate(flight.arrival_time)}</div>
              </div>
            </div>
          </div>

          {/* Dotted Tear Line */}
          <div className="border-t-2 border-dashed border-slate-200 relative my-6">
            <div className="absolute -left-10 -top-3 w-6 h-6 rounded-full bg-slate-50 border-r border-slate-200" />
            <div className="absolute -right-10 -top-3 w-6 h-6 rounded-full bg-slate-50 border-l border-slate-200" />
          </div>

          {/* Contact Details & Barcode Graphic */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div className="space-y-1 text-slate-600">
              <div>Email: <strong className="text-slate-800">{passenger_email}</strong></div>
              <div>Phone: <strong className="text-slate-800">{passenger_phone}</strong></div>
              <div>Total Fare Paid: <strong className="text-emerald-700 font-extrabold">{formatCurrency(total_price)}</strong></div>
            </div>

            {/* Simulated Barcode */}
            <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 text-center">
              <div className="font-mono text-[10px] tracking-widest text-slate-500 mb-1">||||||| | ||||| ||||||| |||</div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Security Verified • Horizn</div>
            </div>
          </div>

        </div>

        {/* Pass Actions */}
        <div className="bg-slate-50 px-8 py-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <button
            onClick={onDone}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition flex items-center justify-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Search More Flights</span>
          </button>

          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-orange-400" />
            <span>Print Boarding Pass</span>
          </button>
        </div>

      </div>

    </div>
  );
}
