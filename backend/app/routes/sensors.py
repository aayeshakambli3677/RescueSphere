from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.sensor import SensorCreate

from app.services.sensor_service import (
    create_sensor,
    get_all_sensors
)

router = APIRouter(
    prefix="/sensors",
    tags=["Sensors"]
)


@router.post("/")
def add_sensor(
    sensor: SensorCreate,
    db: Session = Depends(get_db)
):
    return create_sensor(
        db,
        sensor
    )


@router.get("/")
def fetch_sensors(
    db: Session = Depends(get_db)
):
    return get_all_sensors(db)