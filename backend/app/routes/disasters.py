from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.disaster import Disaster
from app.schemas.disaster import DisasterCreate, DisasterResponse


router = APIRouter(
    prefix="/disasters",
    tags=["Disasters"]
)


# CREATE DISASTER
@router.post("/", response_model=DisasterResponse)
def create_disaster(
    disaster: DisasterCreate,
    db: Session = Depends(get_db)
):
    new_disaster = Disaster(
        title=disaster.title,
        disaster_type=disaster.disaster_type,
        description=disaster.description,
        location=disaster.location,
        severity=disaster.severity
    )

    db.add(new_disaster)
    db.commit()
    db.refresh(new_disaster)

    return new_disaster


# GET ALL DISASTERS
@router.get("/", response_model=list[DisasterResponse])
def get_disasters(
    db: Session = Depends(get_db)
):
    return db.query(Disaster).all()


# GET DISASTER BY ID
@router.get("/{disaster_id}", response_model=DisasterResponse)
def get_disaster(
    disaster_id: int,
    db: Session = Depends(get_db)
):
    disaster = (
        db.query(Disaster)
        .filter(Disaster.id == disaster_id)
        .first()
    )

    if not disaster:
        raise HTTPException(
            status_code=404,
            detail="Disaster not found"
        )

    return disaster


# UPDATE DISASTER
@router.put("/{disaster_id}", response_model=DisasterResponse)
def update_disaster(
    disaster_id: int,
    disaster_data: DisasterCreate,
    db: Session = Depends(get_db)
):
    disaster = (
        db.query(Disaster)
        .filter(Disaster.id == disaster_id)
        .first()
    )

    if not disaster:
        raise HTTPException(
            status_code=404,
            detail="Disaster not found"
        )

    disaster.title = disaster_data.title
    disaster.disaster_type = disaster_data.disaster_type
    disaster.description = disaster_data.description
    disaster.location = disaster_data.location
    disaster.severity = disaster_data.severity

    db.commit()
    db.refresh(disaster)

    return disaster


# DELETE DISASTER
@router.delete("/{disaster_id}")
def delete_disaster(
    disaster_id: int,
    db: Session = Depends(get_db)
):
    disaster = (
        db.query(Disaster)
        .filter(Disaster.id == disaster_id)
        .first()
    )

    if not disaster:
        raise HTTPException(
            status_code=404,
            detail="Disaster not found"
        )

    db.delete(disaster)
    db.commit()

    return {
        "message": "Disaster deleted successfully"
    }

