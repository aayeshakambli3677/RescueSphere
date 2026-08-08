from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.robot import RobotCreate
from app.services.robot_service import (
    create_robot,
    get_robot_by_id,
    delete_robot
)

router = APIRouter(
    prefix="/robots",
    tags=["Robots"]
)


from app.services.robot_service import (
    create_robot,
    get_robot_by_id,
    delete_robot,
    get_all_robots
)

@router.get("/")
def get_all(db: Session = Depends(get_db)):
    return get_all_robots(db)

@router.get("/")
def get_robots(
    db: Session = Depends(get_db)
):
    return get_all_robots(db)

@router.post("/")
def add_robot(
    robot: RobotCreate,
    db: Session = Depends(get_db)
):
    return create_robot(db, robot)

@router.get("/{robot_id}")
def get_robot(
    robot_id: int,
    db: Session = Depends(get_db)
):
    return get_robot_by_id(db, robot_id)

@router.delete("/{robot_id}")
def remove_robot(
    robot_id: int,
    db: Session = Depends(get_db)
):
    return delete_robot(db, robot_id)