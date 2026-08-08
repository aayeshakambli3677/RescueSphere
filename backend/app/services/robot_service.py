from app.models.robot import Robot
from app.schemas.robot import RobotCreate

from app.models.robot_health import RobotHealth
from app.schemas.robot_health import RobotHealthCreate


# ---------------- ROBOT APIs ----------------

def create_robot(db, robot: RobotCreate):
    new_robot = Robot(
        name=robot.name,
        robot_type=robot.robot_type,
        battery_level=robot.battery_level
    )

    db.add(new_robot)
    db.commit()
    db.refresh(new_robot)

    return new_robot


def get_all_robots(db):
    return db.query(Robot).all()


def get_robot_by_id(db, robot_id: int):
    return (
        db.query(Robot)
        .filter(Robot.id == robot_id)
        .first()
    )


def delete_robot(db, robot_id: int):
    robot = (
        db.query(Robot)
        .filter(Robot.id == robot_id)
        .first()
    )

    if not robot:
        return None

    db.delete(robot)
    db.commit()

    return robot


# ---------------- ROBOT HEALTH APIs ----------------

def create_robot_health(
    db,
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


def get_all_robot_health(db):
    return db.query(RobotHealth).all()

def get_robot_health_by_id(db, health_id):
    return (
        db.query(RobotHealth)
        .filter(RobotHealth.id == health_id)
        .first()
    )


def delete_robot_health(db, health_id):
    record = (
        db.query(RobotHealth)
        .filter(RobotHealth.id == health_id)
        .first()
    )

    if not record:
        return None

    db.delete(record)
    db.commit()

    return record