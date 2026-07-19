from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
import app.models

from app.routes.auth import router as auth_router
from app.routes.user import router as user_router
from app.routes.ngo import router as ngo_router
from app.routes.volunteer import router as volunteer_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="NGO AI HUB API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(user_router)
app.include_router(ngo_router)
app.include_router(volunteer_router)


@app.get("/")
def home():
    return {
        "message": "NGO AI HUB Backend Running Successfully"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }