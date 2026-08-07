from sqlalchemy.orm import Session

from app.models.obstacle import Obstacle
from app.schemas.obstacle import ObstacleCreate



def create_obstacle(
    db: Session,
    obstacle: ObstacleCreate
):

    new_obstacle = Obstacle(

        robot_id=obstacle.robot_id,

        obstacle_type=obstacle.obstacle_type,

        distance=obstacle.distance,

        severity=obstacle.severity,

        location=obstacle.location
    )


    db.add(new_obstacle)

    db.commit()

    db.refresh(new_obstacle)


    return new_obstacle



def get_all_obstacles(db: Session):

    return db.query(Obstacle).all()



def get_obstacle_by_id(
    db: Session,
    obstacle_id:int
):

    return (
        db.query(Obstacle)
        .filter(Obstacle.id == obstacle_id)
        .first()
    )



def delete_obstacle(
    db: Session,
    obstacle_id:int
):

    obstacle = (
        db.query(Obstacle)
        .filter(Obstacle.id == obstacle_id)
        .first()
    )


    if not obstacle:
        return None


    db.delete(obstacle)

    db.commit()


    return obstacle