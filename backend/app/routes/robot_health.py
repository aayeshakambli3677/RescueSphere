from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.robot_health import (
    RobotHealthCreate
)

from app.services.robot_service import (
    create_robot_health,
    get_all_robot_health
)

router = APIRouter(
    prefix="/robot-health",
    tags=["Robot Health"]
)


@router.post("/")
def create_health_record(
    robot_health: RobotHealthCreate,
    db: Session = Depends(get_db)
):
    return create_robot_health(
        db,
        robot_health
    )


@router.get("/")
def get_health_records(
    db: Session = Depends(get_db)
):
    return get_all_robot_health(db)