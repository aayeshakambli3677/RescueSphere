from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.alert import AlertCreate

from app.services.alert_service import (
    create_alert,
    get_all_alerts,
    get_alert_by_id,
    resolve_alert
)


router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"]
)



@router.post("/")
def add_alert(
    alert: AlertCreate,
    db: Session = Depends(get_db)
):

    return create_alert(db, alert)



@router.get("/")
def fetch_alerts(
    db: Session = Depends(get_db)
):

    return get_all_alerts(db)



@router.get("/{alert_id}")
def fetch_alert(
    alert_id:int,
    db:Session = Depends(get_db)
):

    return get_alert_by_id(
        db,
        alert_id
    )



@router.put("/{alert_id}/resolve")
def mark_resolved(
    alert_id:int,
    db:Session = Depends(get_db)
):

    return resolve_alert(
        db,
        alert_id
    )