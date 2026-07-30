import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FlightSearchForm from './components/FlightSearchForm';
import DateSimulatorToggle from './components/DateSimulatorToggle';
import FlightFilterBar from './components/FlightFilterBar';
import FlightCard from './components/FlightCard';
import WeatherModal from './components/WeatherModal';
import BookingModal from './components/BookingModal';
import BookingConfirmation from './components/BookingConfirmation';
import BookingLookupModal from './components/BookingLookupModal';
import SkeletonLoader from './components/SkeletonLoader';
import EmptyState from './components/EmptyState';
import { apiService } from './services/api';

export default function App() {
  const [serverStatus, setServerStatus] = useState('checking');
  const [activeTab, setActiveTab] = useState('search');

  // Search & Filter State
  const [searchParams, setSearchParams] = useState({
    origin: 'ATL',
    destination: 'AMS',
    date: '2026-08-05',
    returnDate: '2026-08-12',
    cabin_class: 'All'
  });

  const [filters, setFilters] = useState({
    airline: 'All',
    stops: undefined,
    maxPrice: 3000,
    sortBy: 'departure_time'
  });

  // Custom Weather Demo Mode Switch
  const [weatherMode, setWeatherMode] = useState('auto');

  // Data & Loading States
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals & Active Flows
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedWeather, setSelectedWeather] = useState(null);
  const [weatherModalState, setWeatherModalState] = useState({ isOpen: false, flight: null, weather: null });
  const [activeBooking, setActiveBooking] = useState(null);
  const [showLookupModal, setShowLookupModal] = useState(false);

  // Initial Server Health check & First Search load
  useEffect(() => {
    let isMounted = true;

    const checkServerAndLoadFlights = async () => {
      setServerStatus('checking');
      
      const healthRes = await apiService.checkHealth();
      if (!isMounted) return;

      if (healthRes.success) {
        setServerStatus('online');
      } else {
        setServerStatus('offline');
      }

      fetchFlightResults();
    };

    checkServerAndLoadFlights();

    return () => { isMounted = false; };
  }, []);

  // Fetch flights on search or filter update
  const fetchFlightResults = async () => {
    setLoading(true);

    const queryParams = {
      origin: searchParams.origin,
      destination: searchParams.destination,
      cabin_class: searchParams.cabin_class !== 'All' ? searchParams.cabin_class : undefined,
      airline: filters.airline !== 'All' ? filters.airline : undefined,
      max_price: filters.maxPrice,
      stops: filters.stops,
      sort_by: filters.sortBy
    };

    if (searchParams.date) {
      queryParams.date = searchParams.date;
    }
    if (searchParams.returnDate) {
      queryParams.return_date = searchParams.returnDate;
    }

    const res = await apiService.getFlights(queryParams);
    setLoading(false);

    if (res.success) {
      setFlights(res.data);
    } else {
      setFlights([]);
    }
  };

  useEffect(() => {
    fetchFlightResults();
  }, [filters, searchParams.date, searchParams.returnDate, searchParams.cabin_class]);

  const handleResetFilters = () => {
    setSearchParams({
      origin: 'ATL',
      destination: 'AMS',
      date: '2026-08-05',
      returnDate: '2026-08-12',
      cabin_class: 'All'
    });
    setFilters({
      airline: 'All',
      stops: undefined,
      maxPrice: 3000,
      sortBy: 'departure_time'
    });
  };

  const handleSelectFlightForBooking = (flight, weather) => {
    setSelectedFlight(flight);
    setSelectedWeather(weather);
  };

  const handleOpenWeatherModal = (flight, weather) => {
    setWeatherModalState({
      isOpen: true,
      flight,
      weather
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar
        serverStatus={serverStatus}
        onOpenLookup={() => setShowLookupModal(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Backend Waking / Cold Start Alert Bar */}
      {serverStatus === 'checking' && (
        <div className="bg-amber-500 text-white text-xs font-semibold py-2 px-4 text-center flex items-center justify-center gap-2 shadow-inner">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          Connecting to Horizn server...
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 pb-16">
        
        {/* If user is viewing a confirmed booking ticket */}
        {activeBooking ? (
          <BookingConfirmation
            bookingData={activeBooking}
            onDone={() => setActiveBooking(null)}
          />
        ) : (
          <>
            {/* Hero Header */}
            <div className="bg-indigo-950 text-white pt-10 pb-20 px-4 relative overflow-hidden">
              <div className="max-w-6xl mx-auto text-center relative z-10 space-y-2">
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-sans">
                  Atlanta to Amsterdam Flights
                </h1>
                <p className="text-sm text-indigo-200 max-w-md mx-auto font-normal">
                  Transatlantic route search synced with takeoff & touchdown weather forecasts.
                </p>
              </div>
            </div>

            {/* Flight Search Form */}
            <div className="px-4">
              <FlightSearchForm
                searchParams={searchParams}
                setSearchParams={setSearchParams}
                onSearch={fetchFlightResults}
                onReset={handleResetFilters}
              />
            </div>

            {/* Weather Sync Demo Toggle Banner */}
            <div className="px-4">
              <DateSimulatorToggle
                weatherMode={weatherMode}
                setWeatherMode={setWeatherMode}
              />
            </div>

            {/* Filter & Sorting Bar */}
            <div className="px-4">
              <FlightFilterBar
                filters={filters}
                setFilters={setFilters}
                totalResultsCount={flights.length}
              />
            </div>

            {/* Flight Results List / Loading / Empty State */}
            <div className="px-4 max-w-6xl mx-auto space-y-4">
              {loading ? (
                <SkeletonLoader count={4} />
              ) : flights.length > 0 ? (
                flights.map((flight) => (
                  <FlightCard
                    key={flight.id}
                    flight={flight}
                    weatherMode={weatherMode}
                    returnDate={searchParams.returnDate}
                    onSelectFlight={handleSelectFlightForBooking}
                    onOpenWeatherModal={handleOpenWeatherModal}
                  />
                ))
              ) : (
                <EmptyState onReset={handleResetFilters} />
              )}
            </div>
          </>
        )}

      </main>

      {/* Weather Sync Detailed Modal */}
      {weatherModalState.isOpen && (
        <WeatherModal
          flight={weatherModalState.flight}
          weatherData={weatherModalState.weather}
          onClose={() => setWeatherModalState({ isOpen: false, flight: null, weather: null })}
        />
      )}

      {/* Flight Booking User Info Capture Modal */}
      {selectedFlight && (
        <BookingModal
          flight={selectedFlight}
          weatherData={selectedWeather}
          onClose={() => {
            setSelectedFlight(null);
            setSelectedWeather(null);
          }}
          onBookingSuccess={(bookingRes) => {
            setSelectedFlight(null);
            setSelectedWeather(null);
            setActiveBooking(bookingRes);
          }}
        />
      )}

      {/* PNR Booking Lookup Modal */}
      {showLookupModal && (
        <BookingLookupModal
          onClose={() => setShowLookupModal(false)}
          onFoundBooking={(bookingRecord) => {
            setActiveBooking(bookingRecord);
          }}
        />
      )}

      {/* Footer */}
      <footer className="bg-indigo-950 text-slate-400 text-xs py-6 border-t border-indigo-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white text-sm">Horizn</span>
            <span className="text-slate-500">| ATL ✈ AMS Route</span>
          </div>

          <div className="text-slate-400">
            <span>FastAPI • SQLite • React + Tailwind CSS</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
