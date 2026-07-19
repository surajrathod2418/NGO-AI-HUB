from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    Float,
    ForeignKey
)
from sqlalchemy.orm import relationship

from app.database import Base


# ==========================
# USER TABLE
# ==========================

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    email = Column(String, unique=True, index=True, nullable=False)

    password = Column(String, nullable=False)

    role = Column(String, nullable=False)

    # Relationships
    ngo = relationship("NGO", back_populates="owner", uselist=False)

    volunteer = relationship(
        "Volunteer",
        back_populates="user",
        uselist=False
    )


# ==========================
# NGO TABLE
# ==========================

class NGO(Base):
    __tablename__ = "ngos"

    id = Column(Integer, primary_key=True, index=True)

    ngo_name = Column(String, nullable=False)

    description = Column(String)

    city = Column(String)

    state = Column(String)

    phone = Column(String)

    website = Column(String)

    verified = Column(Boolean, default=False)

    owner_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    owner = relationship(
        "User",
        back_populates="ngo"
    )

    events = relationship(
        "Event",
        back_populates="ngo"
    )

    donations = relationship(
        "Donation",
        back_populates="ngo"
    )


# ==========================
# VOLUNTEER TABLE
# ==========================

class Volunteer(Base):
    __tablename__ = "volunteers"

    id = Column(Integer, primary_key=True, index=True)

    skills = Column(String)

    experience = Column(String)

    city = Column(String)

    availability = Column(String)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    user = relationship(
        "User",
        back_populates="volunteer"
    )

    applications = relationship(
        "Application",
        back_populates="volunteer"
    )


# ==========================
# EVENT TABLE
# ==========================

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    description = Column(String)

    location = Column(String)

    date = Column(String)

    required_volunteers = Column(Integer)

    ngo_id = Column(
        Integer,
        ForeignKey("ngos.id")
    )

    ngo = relationship(
        "NGO",
        back_populates="events"
    )

    applications = relationship(
        "Application",
        back_populates="event"
    )


# ==========================
# DONATION TABLE
# ==========================

class Donation(Base):
    __tablename__ = "donations"

    id = Column(Integer, primary_key=True, index=True)

    donor_name = Column(String)

    amount = Column(Float)

    payment_status = Column(String)

    ngo_id = Column(
        Integer,
        ForeignKey("ngos.id")
    )

    ngo = relationship(
        "NGO",
        back_populates="donations"
    )


# ==========================
# APPLICATION TABLE
# ==========================

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)

    status = Column(String, default="Pending")

    volunteer_id = Column(
        Integer,
        ForeignKey("volunteers.id")
    )

    event_id = Column(
        Integer,
        ForeignKey("events.id")
    )

    volunteer = relationship(
        "Volunteer",
        back_populates="applications"
    )

    event = relationship(
        "Event",
        back_populates="applications"
    )