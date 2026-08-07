from sqlalchemy.orm import Session

from app.models.robot_health import RobotHealth
from app.schemas.robot_health import RobotHealthCreate


def create_robot_health(
    db: Session,
    robot_health: RobotHealthCreate
):
    new_record = RobotHealth(
        robot_id=robot_health.robot_id,
        temperature=robot_health.temperature,
        motor_status=robot_health.motor_status,
        camera_status=robot_health.camera_status,
        gps_status=robot_health.gps_status,
        network_status=robot_health.network_status
    )

    db.add(new_record)
    db.commit()
    db.refresh(new_record)

    return new_record


def get_all_robot_health(db: Session):
    return db.query(RobotHealth).all()


def get_robot_health_by_id(
    db: Session,
    health_id: int
):
    return (
        db.query(RobotHealth)
        .filter(RobotHealth.id == health_id)
        .first()
    )