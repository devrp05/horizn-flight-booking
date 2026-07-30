from sqlalchemy.orm import Session
from .models import Flight
from .database import engine, Base, SessionLocal

INITIAL_FLIGHTS = [
    {
        "flight_number": "DL072",
        "airline": "Delta Air Lines",
        "airline_code": "DL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-05T17:40:00",
        "arrival_time": "2026-08-06T08:15:00",
        "duration_minutes": 515,
        "stops": 0,
        "price": 849.00,
        "cabin_class": "Economy",
        "seats_available": 42
    },
    {
        "flight_number": "KL622",
        "airline": "KLM Royal Dutch Airlines",
        "airline_code": "KL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-05T22:15:00",
        "arrival_time": "2026-08-06T12:45:00",
        "duration_minutes": 510,
        "stops": 0,
        "price": 895.00,
        "cabin_class": "Economy",
        "seats_available": 18
    },
    {
        "flight_number": "AF689",
        "airline": "Air France",
        "airline_code": "AF",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-06T16:20:00",
        "arrival_time": "2026-08-07T08:50:00",
        "duration_minutes": 630,
        "stops": 1,
        "price": 720.00,
        "cabin_class": "Economy",
        "seats_available": 35
    },
    {
        "flight_number": "DL074",
        "airline": "Delta Air Lines",
        "airline_code": "DL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-10T17:40:00",
        "arrival_time": "2026-08-11T08:15:00",
        "duration_minutes": 515,
        "stops": 0,
        "price": 1280.00,
        "cabin_class": "Premium Economy",
        "seats_available": 12
    },
    {
        "flight_number": "KL624",
        "airline": "KLM Royal Dutch Airlines",
        "airline_code": "KL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-12T22:15:00",
        "arrival_time": "2026-08-13T12:45:00",
        "duration_minutes": 510,
        "stops": 0,
        "price": 2450.00,
        "cabin_class": "Business",
        "seats_available": 6
    },
    {
        "flight_number": "UA982",
        "airline": "United Airlines",
        "airline_code": "UA",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-15T14:30:00",
        "arrival_time": "2026-08-16T07:40:00",
        "duration_minutes": 670,
        "stops": 1,
        "price": 640.00,
        "cabin_class": "Economy",
        "seats_available": 50
    },
    {
        "flight_number": "LH440",
        "airline": "Lufthansa",
        "airline_code": "LH",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-18T16:05:00",
        "arrival_time": "2026-08-19T09:30:00",
        "duration_minutes": 685,
        "stops": 1,
        "price": 780.00,
        "cabin_class": "Economy",
        "seats_available": 29
    },
    {
        "flight_number": "BA227",
        "airline": "British Airways",
        "airline_code": "BA",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-20T20:50:00",
        "arrival_time": "2026-08-21T14:15:00",
        "duration_minutes": 685,
        "stops": 1,
        "price": 810.00,
        "cabin_class": "Economy",
        "seats_available": 24
    },
    {
        "flight_number": "DL076",
        "airline": "Delta Air Lines",
        "airline_code": "DL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-25T17:40:00",
        "arrival_time": "2026-08-26T08:15:00",
        "duration_minutes": 515,
        "stops": 0,
        "price": 2890.00,
        "cabin_class": "Business",
        "seats_available": 4
    },
    {
        "flight_number": "KL626",
        "airline": "KLM Royal Dutch Airlines",
        "airline_code": "KL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-08-28T22:15:00",
        "arrival_time": "2026-08-29T12:45:00",
        "duration_minutes": 510,
        "stops": 0,
        "price": 1150.00,
        "cabin_class": "Premium Economy",
        "seats_available": 15
    },
    {
        "flight_number": "DL078",
        "airline": "Delta Air Lines",
        "airline_code": "DL",
        "origin_code": "ATL",
        "origin_city": "Atlanta",
        "destination_code": "AMS",
        "destination_city": "Amsterdam",
        "departure_time": "2026-09-02T17:40:00",
        "arrival_time": "2026-09-03T08:15:00",
        "duration_minutes": 515,
        "stops": 0,
        "price": 860.00,
        "cabin_class": "Economy",
        "seats_available": 48
    }
]

def seed_database_if_empty(db: Session):
    Base.metadata.create_all(bind=engine)
    existing_count = db.query(Flight).count()
    if existing_count == 0:
        for flight_data in INITIAL_FLIGHTS:
            flight = Flight(**flight_data)
            db.add(flight)
        db.commit()
        print(f"Successfully seeded database with {len(INITIAL_FLIGHTS)} ATL -> AMS flights.")
    else:
        print(f"Database already populated with {existing_count} flights.")

if __name__ == "__main__":
    db = SessionLocal()
    try:
        seed_database_if_empty(db)
    finally:
        db.close()
