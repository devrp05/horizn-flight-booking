from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class FlightBase(BaseModel):
    flight_number: str
    airline: str
    airline_code: str
    origin_code: str = "ATL"
    origin_city: str = "Atlanta"
    destination_code: str = "AMS"
    destination_city: str = "Amsterdam"
    departure_time: str
    arrival_time: str
    duration_minutes: int
    stops: int = 0
    price: float
    cabin_class: str = "Economy"
    seats_available: int = 45

class FlightResponse(FlightBase):
    id: int

    class Config:
        from_attributes = True

class BookingCreate(BaseModel):
    flight_id: int
    passenger_name: str = Field(..., min_length=2, description="Passenger full name")
    passenger_email: str = Field(..., description="Passenger email address")
    passenger_phone: str = Field(..., description="Passenger phone number")
    seat_number: Optional[str] = "14B"

class BookingResponse(BaseModel):
    id: int
    booking_reference: str
    flight_id: int
    passenger_name: str
    passenger_email: str
    passenger_phone: str
    seat_number: str
    total_price: float
    booking_date: str
    flight: FlightResponse

    class Config:
        from_attributes = True

class WeatherPoint(BaseModel):
    airport_code: str
    city_name: str
    action_label: str
    temp_f: int
    temp_c: int
    condition: str
    condition_icon: str
    local_time_label: str

class LegWeather(BaseModel):
    origin: WeatherPoint
    destination: WeatherPoint

class FlightWeatherResponse(BaseModel):
    flight_id: int
    departure_date: str
    is_simulated_approaching: bool
    mode_label: str
    outbound: LegWeather
    return_leg: LegWeather
