from pydantic import BaseModel, EmailStr


# =========================
# USER SCHEMAS
# =========================

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


# =========================
# NGO SCHEMAS
# =========================

class NGOCreate(BaseModel):
    ngo_name: str
    description: str
    city: str
    state: str
    phone: str
    website: str


class NGOResponse(NGOCreate):
    id: int
    verified: bool

    class Config:
        from_attributes = True


# =========================
# VOLUNTEER SCHEMAS
# =========================

class VolunteerCreate(BaseModel):
    skills: str
    experience: str
    city: str
    availability: str


class VolunteerResponse(VolunteerCreate):
    id: int

    class Config:
        from_attributes = True


# =========================
# EVENT SCHEMAS
# =========================

class EventCreate(BaseModel):
    title: str
    description: str
    location: str
    date: str
    required_volunteers: int


class EventResponse(EventCreate):
    id: int

    class Config:
        from_attributes = True


# =========================
# DONATION SCHEMAS
# =========================

class DonationCreate(BaseModel):
    donor_name: str
    amount: float
    payment_status: str


class DonationResponse(DonationCreate):
    id: int

    class Config:
        from_attributes = True


# =========================
# APPLICATION SCHEMAS
# =========================

class ApplicationCreate(BaseModel):
    volunteer_id: int
    event_id: int


class ApplicationResponse(BaseModel):
    id: int
    status: str

    class Config:
        from_attributes = True