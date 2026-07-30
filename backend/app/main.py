import os
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import engine, Base, get_db
from .seed import seed_database_if_empty
from .models import Flight
from .routes import flights, weather, bookings

app = FastAPI(
    title="Horizn Flight Booking API",
    description="Backend API powering Horizn Flight Search, Weather Sync Engine, and Bookings.",
    version="1.0.0"
)

# Configurable CORS origins (supports Vercel deployments, local dev, and wildcard)
raw_origins = os.environ.get("ALLOWED_ORIGINS", "*")
if raw_origins == "*":
    origins = ["*"]
else:
    origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    db = SessionLocal_startup()
    try:
        seed_database_if_empty(db)
    finally:
        db.close()

from .database import SessionLocal as SessionLocal_startup

# Register Routers
app.include_router(flights.router)
app.include_router(weather.router)
app.include_router(bookings.router)

@app.get("/api/health")
def health_check(db: Session = Depends(get_db)):
    """Health check endpoint used by frontend to handle free-tier server cold start loading states."""
    flight_count = db.query(Flight).count()
    return {
        "status": "healthy",
        "service": "Horizn Flight Engine",
        "seeded_flights_count": flight_count
    }
