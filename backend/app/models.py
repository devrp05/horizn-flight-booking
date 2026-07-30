from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Flight(Base):
    __tablename__ = "flights"

    id = Column(Integer, primary_key=True, index=True)
    flight_number = Column(String, index=True)
    airline = Column(String)
    airline_code = Column(String)
    origin_code = Column(String, default="ATL")
    origin_city = Column(String, default="Atlanta")
    destination_code = Column(String, default="AMS")
    destination_city = Column(String, default="Amsterdam")
    departure_time = Column(String)  # ISO 8601 string
    arrival_time = Column(String)    # ISO 8601 string
    duration_minutes = Column(Integer)
    stops = Column(Integer, default=0)
    price = Column(Float)
    cabin_class = Column(String, default="Economy")
    seats_available = Column(Integer, default=45)

    bookings = relationship("Booking", back_populates="flight")

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    booking_reference = Column(String, unique=True, index=True)
    flight_id = Column(Integer, ForeignKey("flights.id"))
    passenger_name = Column(String)
    passenger_email = Column(String)
    passenger_phone = Column(String)
    seat_number = Column(String)
    total_price = Column(Float)
    booking_date = Column(String)

    flight = relationship("Flight", back_populates="bookings")
