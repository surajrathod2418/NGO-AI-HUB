from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import NGO
from app.schemas import NGOCreate, NGOResponse

router = APIRouter(
    prefix="/ngo",
    tags=["NGO"]
)


@router.post("/create", response_model=NGOResponse)
def create_ngo(
    ngo: NGOCreate,
    db: Session = Depends(get_db)
):

    new_ngo = NGO(
        ngo_name=ngo.ngo_name,
        description=ngo.description,
        city=ngo.city,
        state=ngo.state,
        phone=ngo.phone,
        website=ngo.website
    )

    db.add(new_ngo)
    db.commit()
    db.refresh(new_ngo)

    return new_ngo


@router.get("/list")
def get_ngos(
    db: Session = Depends(get_db)
):

    ngos = db.query(NGO).all()

    return ngos