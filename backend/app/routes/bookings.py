import random
import string
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Flight, Booking
from ..schemas import BookingCreate, BookingResponse

router = APIRouter(prefix="/api/bookings", tags=["bookings"])

def generate_pnr_code(length: int = 6) -> str:
    """Generates a random 6-character uppercase alphanumeric PNR code e.g. HZ9K42."""
    chars = string.ascii_uppercase + string.digits
    # Exclude confusing characters O, 0, I, 1
    clean_chars = ''.join([c for c in chars if c not in ['O', '0', 'I', '1']])
    pnr_suffix = ''.join(random.choices(clean_chars, k=length - 2))
    return f"HZ{pnr_suffix}"

@router.post("", response_model=BookingResponse)
def create_booking(payload: BookingCreate, db: Session = Depends(get_db)):
    # 1. Fetch flight
    flight = db.query(Flight).filter(Flight.id == payload.flight_id).first()
    if not flight:
        raise HTTPException(status_code=404, detail="Selected flight was not found.")

    if flight.seats_available <= 0:
        raise HTTPException(status_code=400, detail="Sorry, this flight is fully booked.")

    # 2. Generate unique booking reference
    attempts = 0
    pnr = generate_pnr_code()
    while db.query(Booking).filter(Booking.booking_reference == pnr).first() and attempts < 10:
        pnr = generate_pnr_code()
        attempts += 1

    # 3. Create booking record
    new_booking = Booking(
        booking_reference=pnr,
        flight_id=flight.id,
        passenger_name=payload.passenger_name.strip(),
        passenger_email=payload.passenger_email.strip().lower(),
        passenger_phone=payload.passenger_phone.strip(),
        seat_number=payload.seat_number or "14B",
        total_price=flight.price,
        booking_date=datetime.now().isoformat()
    )

    # 4. Decrement available seats
    flight.seats_available -= 1

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    return new_booking

@router.get("/{reference}", response_model=BookingResponse)
def get_booking_by_reference(reference: str, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.booking_reference == reference.upper()).first()
    if not booking:
        raise HTTPException(status_code=404, detail=f"Booking reference '{reference}' not found.")
    return booking
