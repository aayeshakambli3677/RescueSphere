from sqlalchemy.orm import Session
from app.models.mission import Mission
from app.schemas.mission import MissionCreate


def create_mission(
    db: Session,
    mission: MissionCreate
):

    new_mission = Mission(
        disaster_id=mission.disaster_id,
        robot_id=mission.robot_id,
        mission_type=mission.mission_type
    )

    db.add(new_mission)
    db.commit()
    db.refresh(new_mission)

    return new_mission


def get_all_missions(db: Session):

    return db.query(Mission).all()


def get_mission_by_id(
    db: Session,
    mission_id: int
):

    return (
        db.query(Mission)
        .filter(Mission.id == mission_id)
        .first()
    )


def update_mission_status(
    db: Session,
    mission_id: int,
    status: str
):

    mission = get_mission_by_id(db, mission_id)

    if mission:
        mission.status = status
        db.commit()
        db.refresh(mission)

    return mission