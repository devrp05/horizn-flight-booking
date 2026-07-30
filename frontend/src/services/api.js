import axios from 'axios';

// Priority: 1. VITE_API_URL env var, 2. Production Render URL, 3. Localhost fallback
const API_BASE_URL = 
  import.meta.env.VITE_API_URL || 
  (import.meta.env.PROD ? 'https://horizn-flight-booking.onrender.com' : 'http://localhost:8000');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export const apiService = {
  checkHealth: async () => {
    try {
      const response = await apiClient.get('/api/health');
      return { success: true, data: response.data };
    } catch (error) {
      console.warn('Backend server waking up or unavailable:', error);
      return { success: false, error: error.message };
    }
  },

  getFlights: async (params = {}) => {
    try {
      const response = await apiClient.get('/api/flights', { params });
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Error fetching flights:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch flight search results.' 
      };
    }
  },

  getFlightById: async (flightId) => {
    try {
      const response = await apiClient.get(`/api/flights/${flightId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Flight not found.' 
      };
    }
  },

  getWeatherForFlight: async (flightId, mode = 'auto', returnDate = null) => {
    try {
      const response = await apiClient.get(`/api/weather/flight/${flightId}`, {
        params: { mode, return_date: returnDate }
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Error fetching weather sync data:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to retrieve weather sync payload.' 
      };
    }
  },

  createBooking: async (bookingPayload) => {
    try {
      const response = await apiClient.post('/api/bookings', bookingPayload);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Booking error:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Booking request failed. Please check passenger details.' 
      };
    }
  },

  getBookingByReference: async (reference) => {
    try {
      const response = await apiClient.get(`/api/bookings/${reference.trim().toUpperCase()}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || `Booking reference '${reference}' was not found.` 
      };
    }
  }
};
