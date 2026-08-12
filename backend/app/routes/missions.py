from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.mission import Mission
from app.schemas.mission import MissionCreate, MissionResponse


router = APIRouter(
    prefix="/missions",
    tags=["Missions"]
)


@router.get("/test")
def missions_test():
    return {
        "message": "Missions route working"
    }


@router.get("/", response_model=list[MissionResponse])
def get_missions(
    db: Session = Depends(get_db)
):
    return db.query(Mission).all()


@router.get("/{mission_id}", response_model=MissionResponse)
def get_mission(
    mission_id: int,
    db: Session = Depends(get_db)
):
    mission = db.query(Mission).filter(
        Mission.id == mission_id
    ).first()

    if not mission:
        raise HTTPException(
            status_code=404,
            detail="Mission not found"
        )

    return mission


@router.post("/", response_model=MissionResponse)
def create_mission(
    mission_data: MissionCreate,
    db: Session = Depends(get_db)
):
    mission = Mission(
        disaster_id=mission_data.disaster_id,
        robot_id=mission_data.robot_id,
        mission_type=mission_data.mission_type,
        location=mission_data.location,
        team=mission_data.team,
        priority=mission_data.priority,
        status=mission_data.status,
        progress=mission_data.progress,
        victims=mission_data.victims,
        start_time=mission_data.start_time,
    )

    db.add(mission)
    db.commit()
    db.refresh(mission)

    return mission


@router.delete("/{mission_id}")
def delete_mission(
    mission_id: int,
    db: Session = Depends(get_db)
):
    mission = db.query(Mission).filter(
        Mission.id == mission_id
    ).first()

    if not mission:
        raise HTTPException(
            status_code=404,
            detail="Mission not found"
        )

    db.delete(mission)
    db.commit()

    return {
        "message": "Mission deleted successfully"
    }