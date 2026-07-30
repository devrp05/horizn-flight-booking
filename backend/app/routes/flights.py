from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..models import Flight
from ..schemas import FlightResponse

router = APIRouter(prefix="/api/flights", tags=["flights"])

@router.get("", response_model=List[FlightResponse])
def get_flights(
    origin: Optional[str] = Query(None, description="Origin airport code e.g. ATL"),
    destination: Optional[str] = Query(None, description="Destination airport code e.g. AMS"),
    date: Optional[str] = Query(None, description="Departure date in YYYY-MM-DD format"),
    return_date: Optional[str] = Query(None, description="Return date in YYYY-MM-DD format"),
    airline: Optional[str] = Query(None, description="Filter by airline name"),
    cabin_class: Optional[str] = Query(None, description="Filter by cabin class"),
    max_price: Optional[float] = Query(None, description="Filter by maximum price"),
    stops: Optional[int] = Query(None, description="Filter by stops (0=Nonstop, 1=1 Stop)"),
    sort_by: Optional[str] = Query("departure_time", description="Sort by: price_asc, price_desc, departure_time, duration"),
    db: Session = Depends(get_db)
):
    query = db.query(Flight)

    if origin:
        query = query.filter(Flight.origin_code.ilike(f"%{origin}%"))
    if destination:
        query = query.filter(Flight.destination_code.ilike(f"%{destination}%"))

    if airline and airline != "All":
        query = query.filter(Flight.airline.ilike(f"%{airline}%"))
    if cabin_class and cabin_class != "All":
        query = query.filter(Flight.cabin_class.ilike(f"%{cabin_class}%"))
    if max_price is not None:
        query = query.filter(Flight.price <= max_price)
    if stops is not None:
        query = query.filter(Flight.stops == stops)

    # Sorting
    if sort_by == "price_asc":
        query = query.order_by(Flight.price.asc())
    elif sort_by == "price_desc":
        query = query.order_by(Flight.price.desc())
    elif sort_by == "duration":
        query = query.order_by(Flight.duration_minutes.asc())
    else:  # default departure_time
        query = query.order_by(Flight.departure_time.asc())

    flights = query.all()

    # Dynamic date adjustment for display if a search date is provided
    if date and flights:
        adjusted_flights = []
        for f in flights:
            # Create a copy with the departure date aligned to requested date for demonstration
            dep_time_part = f.departure_time.split("T")[1] if "T" in f.departure_time else "17:40:00"
            arr_time_part = f.arrival_time.split("T")[1] if "T" in f.arrival_time else "08:15:00"
            
            # Simple dict representation
            flight_dict = {
                "id": f.id,
                "flight_number": f.flight_number,
                "airline": f.airline,
                "airline_code": f.airline_code,
                "origin_code": f.origin_code,
                "origin_city": f.origin_city,
                "destination_code": f.destination_code,
                "destination_city": f.destination_city,
                "departure_time": f"{date}T{dep_time_part}",
                "arrival_time": f"{date}T{arr_time_part}",
                "duration_minutes": f.duration_minutes,
                "stops": f.stops,
                "price": f.price,
                "cabin_class": f.cabin_class,
                "seats_available": f.seats_available
            }
            adjusted_flights.append(flight_dict)
        return adjusted_flights

    return flights

@router.get("/{flight_id}", response_model=FlightResponse)
def get_flight_by_id(flight_id: int, db: Session = Depends(get_db)):
    flight = db.query(Flight).filter(Flight.id == flight_id).first()
    if not flight:
        raise HTTPException(status_code=404, detail=f"Flight with ID {flight_id} not found.")
    return flight
