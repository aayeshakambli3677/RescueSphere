from sqlalchemy.orm import Session
from app.models.robot import Robot
from app.schemas.robot import RobotCreate


def create_robot(
    db: Session,
    robot: RobotCreate
):

    new_robot = Robot(
        name=robot.name,
        robot_type=robot.robot_type,
        battery_level=robot.battery_level
    )

    db.add(new_robot)
    db.commit()
    db.refresh(new_robot)

    return new_robot


def get_all_robots(db: Session):

    return db.query(Robot).all()


def get_robot_by_id(
    db: Session,
    robot_id: int
):

    return (
        db.query(Robot)
        .filter(Robot.id == robot_id)
        .first()
    )


def update_robot_status(
    db: Session,
    robot_id: int,
    status: str
):

    robot = get_robot_by_id(db, robot_id)

    if robot:
        robot.status = status
        db.commit()
        db.refresh(robot)

    return robot