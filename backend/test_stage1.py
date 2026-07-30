import sys
import os

# Add backend directory to sys.path
backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, backend_dir)

from app.database import SessionLocal, engine, Base
from app.seed import seed_database_if_empty
from app.models import Flight
from app.weather import get_weather_forecast

def main():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database_if_empty(db)
        count = db.query(Flight).count()
        print(f"✅ Total flights in SQLite database: {count}")

        flight = db.query(Flight).first()
        print(f"✈️ Sample flight: {flight.flight_number} - {flight.airline} | {flight.origin_code} ({flight.origin_city}) -> {flight.destination_code} ({flight.destination_city}) | ${flight.price}")

        weather = get_weather_forecast(flight.departure_time, flight.arrival_time)
        print(f"🌤️ Weather Mode: {weather['mode_label']}")
        print(f"📍 ATL Origin: {weather['origin']['temp_f']}°F ({weather['origin']['condition']}) - {weather['origin']['advisory']}")
        print(f"📍 AMS Destination: {weather['destination']['temp_c']}°C ({weather['destination']['condition']}) - {weather['destination']['advisory']}")
    finally:
        db.close()

if __name__ == "__main__":
    main()
