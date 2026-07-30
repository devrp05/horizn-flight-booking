# Horizn — Transatlantic Flight Booking & Weather Sync App

**Horizn** is a modern consumer-grade flight booking web application featuring a signature **Live Departure & Arrival Weather Sync** engine. It provides seamless flight search, detailed itinerary viewing with time-adjusted weather forecasts, and minimal-friction flight booking.

---

## ✈️ Core Features

1. **Flight Search & Filtering**:
   - Pre-loaded SQLite database with **11 realistic ATL → AMS flights** across major carriers (Delta Air Lines, KLM Royal Dutch, Air France, United Airlines, Lufthansa, British Airways).
   - Filter by airline, cabin class (Economy, Premium Economy, Business), max price slider, and nonstop vs. 1 stop.
   - Sort results by departure time, price, or flight duration.

2. **Live Departure & Arrival Weather Sync Engine (Standout Feature)**:
   - **ATL Takeoff Weather**: Local temperature, weather condition (e.g. "Sunny with Soft Sunset Glow"), wind speed, humidity, precipitation probability, and flight departure advisory.
   - **AMS Touchdown Weather**: Local landing temperature, weather condition (e.g. "Crisp Morning Light"), wind speed, humidity, rain probability, and touchdown advisory.
   - **Smart Time-Adjusted Data**:
     - Flights **>14 days out**: Displays historical seasonal climate benchmarks.
     - Flights **≤14 days out**: Displays live hourly micro-forecasts targeted at departure and arrival times.
   - **Interactive Weather Demo Switch**: Built-in UI toggle ("Auto Date Logic", "Force Live Micro-Forecast", "Force Seasonal Averages") for live reviewer testing.

3. **User Info Capture & Booking Flow**:
   - Minimal required fields (Full Name, Email, Phone Number, Seat Selection).
   - Zero unnecessary friction (no passport numbers or payment details required).
   - Generates unique 6-character PNR reference codes (e.g., `HZ9K42`).
   - High-fidelity printable **Boarding Pass Ticket View**.
   - **PNR Booking Lookup**: Search and retrieve any existing reservation by code.

4. **Error Resilience & Cold Start Awareness**:
   - Backend health check (`GET /api/health`) displays a friendly `"Connecting to server..."` banner if waking up from a free-tier hosting cold start.
   - Animated skeleton loading cards during API fetch operations.
   - Friendly empty-state fallbacks with a 1-click "Reset Search Filters" button.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS (Horizn design palette: Deep Indigo `#0B132B`, Warm Coral Accent `#FF5A36`, Soft Cloud Grey `#F4F6F9`), Lucide React icons, Axios.
- **Backend**: Python (FastAPI + Pydantic + SQLAlchemy + SQLite3).
- **Database**: SQLite3 (`horizn.db`) auto-seeded on startup.

---

## 🚀 How to Run Locally

### 1. Run the Python FastAPI Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python run.py
```
*Backend runs at:* `http://localhost:8000`  
*Swagger API Docs:* `http://localhost:8000/docs`

### 2. Run the React Frontend
```bash
cd frontend
npm install
npm run dev
```
*Frontend app runs at:* `http://localhost:5173`

---

## 🌐 Simple Deployment Guide

### Backend (Render Web Service)
1. Push project to GitHub.
2. Create a new **Web Service** on [Render.com](https://render.com).
3. Set **Root Directory**: `backend`
4. Set **Build Command**: `pip install -r requirements.txt`
5. Set **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. *Data Persistence*: SQLite automatically initializes and seeds 11 flights on startup.

### Frontend (Vercel or Render Static Site)
1. Create a new **Project** on [Vercel](https://vercel.com).
2. Set **Root Directory**: `frontend`
3. Set **Environment Variable**: `VITE_API_URL` = `https://your-backend.onrender.com`
4. Deploy!
