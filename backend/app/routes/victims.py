from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.victim import VictimCreate, VictimResponse

from app.services.victim_service import (
    create_victim,
    get_all_victims,
    get_victim_by_id,
    delete_victim
)


router = APIRouter(
    prefix="/victims",
    tags=["Victims"]
)


@router.post("/", response_model=VictimResponse)
def add_victim(
    victim: VictimCreate,
    db: Session = Depends(get_db)
):
    return create_victim(db, victim)


@router.get("/", response_model=list[VictimResponse])
def get_victims(
    db: Session = Depends(get_db)
):
    return get_all_victims(db)


@router.get("/{victim_id}", response_model=VictimResponse)
def get_victim(
    victim_id: int,
    db: Session = Depends(get_db)
):
    victim = get_victim_by_id(
        db,
        victim_id
    )

    if not victim:
        raise HTTPException(
            status_code=404,
            detail="Victim not found"
        )

    return victim


@router.delete("/{victim_id}")
def remove_victim(
    victim_id: int,
    db: Session = Depends(get_db)
):
    victim = delete_victim(
        db,
        victim_id
    )

    if not victim:
        raise HTTPException(
            status_code=404,
            detail="Victim not found"
        )

    return {
        "message": "Victim deleted successfully"
    }