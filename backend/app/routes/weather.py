from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from ..database import get_db
from ..models import Flight
from ..schemas import FlightWeatherResponse
from ..weather import get_weather_forecast

router = APIRouter(prefix="/api/weather", tags=["weather"])

@router.get("/flight/{flight_id}", response_model=FlightWeatherResponse)
def get_flight_weather(
    flight_id: int,
    mode: Optional[str] = Query("auto", description="Weather mode: auto, seasonal, live"),
    return_date: Optional[str] = Query(None, description="Return date in YYYY-MM-DD format"),
    db: Session = Depends(get_db)
):
    flight = db.query(Flight).filter(Flight.id == flight_id).first()
    if not flight:
        raise HTTPException(status_code=404, detail=f"Flight with ID {flight_id} not found.")

    force_mode = None
    if mode in ["seasonal", "live"]:
        force_mode = mode

    weather_data = get_weather_forecast(
        departure_time_iso=flight.departure_time,
        arrival_time_iso=flight.arrival_time,
        return_date_iso=return_date,
        force_mode=force_mode
    )

    dep_date_label = flight.departure_time.split("T")[0]

    return {
        "flight_id": flight.id,
        "departure_date": dep_date_label,
        "is_simulated_approaching": weather_data["is_simulated_approaching"],
        "mode_label": weather_data["mode_label"],
        "outbound": weather_data["outbound"],
        "return_leg": weather_data["return_leg"]
    }
