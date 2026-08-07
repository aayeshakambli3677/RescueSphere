from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.obstacle import ObstacleCreate, ObstacleResponse

from app.services.obstacle_service import (
    create_obstacle,
    get_all_obstacles,
    get_obstacle_by_id,
    delete_obstacle
)


router = APIRouter(
    prefix="/obstacles",
    tags=["Obstacles"]
)



@router.post(
    "/",
    response_model=ObstacleResponse
)
def create(
    obstacle: ObstacleCreate,
    db: Session = Depends(get_db)
):

    return create_obstacle(
        db,
        obstacle
    )



@router.get(
    "/",
    response_model=list[ObstacleResponse]
)
def get_all(
    db: Session = Depends(get_db)
):

    return get_all_obstacles(db)



@router.get(
    "/{id}",
    response_model=ObstacleResponse
)
def get_one(
    id:int,
    db:Session=Depends(get_db)
):

    return get_obstacle_by_id(
        db,
        id
    )



@router.delete(
    "/{id}"
)
def delete(
    id:int,
    db:Session=Depends(get_db)
):

    return delete_obstacle(
        db,
        id
    )